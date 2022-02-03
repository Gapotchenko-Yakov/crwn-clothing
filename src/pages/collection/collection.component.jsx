import React from "react";
import { useParams } from "react-router-dom";
import { connect } from "react-redux";
import { createStructuredSelector } from "reselect";
import { selectCollection } from "../../redux/shop/shop.selectors";

const myWithRouterHOC = WrappedComponent => (props = {'title' : 'props of HOC'}) => {
    const params = useParams();
    // etc... other react-router-dom v6 hooks
  
    return (
      <WrappedComponent
        {...props}
        params={params}
        // etc...
      />
    );
  };


/*const HocToUseParams = (ReactComp) => props => {
    const params = useParams();

    return <CollectionPage params={params} />
}*/

const CollectionPage = ({params, collection}) => {
    console.log('params at CollectionPage   ', params)
    console.log('collection at CollectionPage   ', collection)

    
    return (
            <>
                <div className="collection-page">
                   <h2> COLLECTION PAGE </h2>
                   {Object.values(collection).map( item => (
                     <div>
                       {item}
                      </div>
                     ))}
                </div>
            </>
        );
}

const mapStateToProps = (state, ownProps) => {
    console.log('ownProps  ', ownProps)

    return ({
    collection: selectCollection(ownProps.params.collectionId)(state)
})

}


export default myWithRouterHOC(connect(mapStateToProps)(CollectionPage));

