import StoreCard from "./StoreCard";

import "../../styles/productComparison/StoreList.css";


function StoreList({
    product,
    listings
}) {

    return (

        <div className="store-list">

            {listings.map((listing) => (

                <StoreCard
                    key={listing.listingId}
                    listing={listing}
                    product={product}
                />

            ))}

        </div>

    );

}


export default StoreList;