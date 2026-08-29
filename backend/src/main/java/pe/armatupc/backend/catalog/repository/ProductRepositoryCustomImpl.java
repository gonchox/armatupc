package pe.armatupc.backend.catalog.repository;

import java.util.List;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.TypedQuery;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Fetch;
import jakarta.persistence.criteria.JoinType;
import jakarta.persistence.criteria.Root;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Repository;

import pe.armatupc.backend.catalog.entity.Product;

@Repository
public class ProductRepositoryCustomImpl
        implements ProductRepositoryCustom {

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public Page<Product> findAllWithDetails(
            Specification<Product> specification,
            Pageable pageable) {

        CriteriaBuilder cb = entityManager.getCriteriaBuilder();

        CriteriaQuery<Product> query = cb.createQuery(Product.class);

        Root<Product> root = query.from(Product.class);

        // ============================================
        // Cargar Brand y Category en la misma consulta
        // ============================================

        root.fetch("brand", JoinType.INNER);
        root.fetch("category", JoinType.INNER);

        // ============================================
        // Aplicar Specification existente
        // ============================================

        if (specification != null) {

            query.where(
                    specification.toPredicate(
                            root,
                            query,
                            cb));
        }

        // ============================================
        // Ordenamiento
        // ============================================

        if (pageable.getSort().isSorted()) {

            query.orderBy(
                    pageable.getSort()
                            .stream()
                            .map(order -> {

                                var expression = root.get(order.getProperty());

                                return order.isAscending()
                                        ? cb.asc(expression)
                                        : cb.desc(expression);

                            })
                            .toList());
        }

        TypedQuery<Product> typedQuery = entityManager.createQuery(query);

        // ============================================
        // Paginación
        // ============================================

        typedQuery.setFirstResult(
                (int) pageable.getOffset());

        typedQuery.setMaxResults(
                pageable.getPageSize());

        List<Product> content = typedQuery.getResultList();

        // ============================================
        // Count
        // ============================================

        CriteriaQuery<Long> countQuery = cb.createQuery(Long.class);

        Root<Product> countRoot = countQuery.from(Product.class);

        countQuery.select(
                cb.count(countRoot));

        if (specification != null) {

            countQuery.where(
                    specification.toPredicate(
                            countRoot,
                            countQuery,
                            cb));
        }

        Long total = entityManager
                .createQuery(countQuery)
                .getSingleResult();

        return new PageImpl<>(
                content,
                pageable,
                total);
    }
}