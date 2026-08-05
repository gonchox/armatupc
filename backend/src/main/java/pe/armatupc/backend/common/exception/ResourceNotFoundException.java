package pe.armatupc.backend.common.exception;

public class ResourceNotFoundException extends BusinessException {

    public ResourceNotFoundException(String resource, Object id) {

        super(resource + " with id " + id + " was not found.");

    }

}