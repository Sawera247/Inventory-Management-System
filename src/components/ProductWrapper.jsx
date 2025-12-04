import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ProductForm from "./ProductForm";
import ProductCard from "./ProductCard";
import { addProduct, updateProduct, deleteProduct } from "../features/productsSlice";

export default function ProductWrapper() {
  const dispatch = useDispatch();
  const user = useSelector(s => s.auth.user);
  const products = useSelector(s => s.products.items);

  const [showModal, setShowModal] = useState(false);
  const [formKey, setFormKey] = useState(Date.now());
  const [editProduct, setEditProduct] = useState(null);

  const handleAdd = (product) => {
    const userProducts = products.filter(p => p.userId === user.uid);
    if (!editProduct && userProducts.length >= 10) {
      setShowModal(true);
      return;
    }

    if (editProduct) {
      dispatch(updateProduct({ ...product, id: editProduct.id, userId: user.uid }));
      setEditProduct(null);
    } else {
      dispatch(addProduct({ ...product, userId: user.uid, id: Date.now() }));
    }

    setFormKey(Date.now()); // reset form
  };

  const handleEdit = (product) => {
    setEditProduct(product);
    setFormKey(Date.now());
  };

  const handleDelete = (id) => {
    dispatch(deleteProduct(id));
  };

  const userProducts = products.filter(p => p.userId === user.uid);

  return (
    <>
      <ProductForm
        key={formKey}
        onSubmit={handleAdd}
        initial={editProduct}
        onCancel={() => setEditProduct(null)}
      />

      {userProducts.length > 0 && (
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {userProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onEdit={() => handleEdit(product)}
              onDelete={() => handleDelete(product.id)}
              showActions={true}
            />
          ))}
        </div>
      )}

      {showModal && (
        <div className="modal-bg">
          <div className="modal">
            <h3 className="modal-title">Limit Reached</h3>
            <p className="modal-text">You reached 10 products. Buy Pro to add more.</p>
            <button
              className="modal-btn modal-btn-confirm"
              onClick={() => setShowModal(false)}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </>
  );
}
