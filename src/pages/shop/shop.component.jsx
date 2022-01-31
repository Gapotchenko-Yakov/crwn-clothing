import React from "react";

import CollectionPreview from "../collection-preview/collection-preview.component";
import {connect} from 'react-redux';
import {createStructuredSelector} from 'reselect'
import { selectShopCollections } from "../../redux/shop/shop.selectors";

const ShopPage = ({collections}) => (
            <>
                <div className="shop-page">
                    {
                        collections.map(({id, ...other}) => <CollectionPreview key={id} {...other}/>)
                    }
                </div>
            </>
        )


const mapStateToProps = createStructuredSelector({
    collections: selectShopCollections,
})

export default connect(mapStateToProps)(ShopPage);

