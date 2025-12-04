import React, { useState, useEffect } from 'react';

export default function ProductForm({ onSubmit, initial, onCancel }) {
  const [form, setForm] = useState({
    name: '',
    price: '',
    category: '',
    stock: '',
    description: '',
    imageUrl: ''
  });

  useEffect(() => {
    if (initial) setForm({ ...initial });
    else setForm({ name: '', price: '', category: '', stock: '', description: '', imageUrl: '' });
  }, [initial]);

  const change = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = e => {
    e.preventDefault();
    onSubmit({ ...form, price: Number(form.price), stock: Number(form.stock) });

    if (!initial) {
      setForm({ name: '', price: '', category: '', stock: '', description: '', imageUrl: '' });
    }
  };

  return (
    <form 
      onSubmit={submit} 
      className="bg-[#2A2A2D] p-6 sm:p-8 rounded-xl shadow-lg flex flex-col gap-4 max-w-lg mx-auto"
    >
      <h3 className="text-xl sm:text-2xl font-semibold text-[#F5F5F5]">
        {initial ? 'Edit Product' : 'Add Product'}
      </h3>

      <input
        name="name"
        value={form.name}
        onChange={change}
        placeholder="Product Name"
        className="input bg-[#1E1E1E] text-[#F5F5F5]"
        required
      />
      <input
        name="price"
        value={form.price}
        onChange={change}
        placeholder="Price"
        type="number"
        className="input bg-[#1E1E1E] text-[#F5F5F5]"
        required
      />
      <input
        name="category"
        value={form.category}
        onChange={change}
        placeholder="Category"
        className="input bg-[#1E1E1E] text-[#F5F5F5]"
      />
      <input
        name="stock"
        value={form.stock}
        onChange={change}
        placeholder="Stock Quantity"
        type="number"
        className="input bg-[#1E1E1E] text-[#F5F5F5]"
      />
      <input
        name="imageUrl"
        value={form.imageUrl}
        onChange={change}
        placeholder="Image URL"
        className="input bg-[#1E1E1E] text-[#F5F5F5]"
      />
      <textarea
        name="description"
        value={form.description}
        onChange={change}
        placeholder="Description"
        className="input bg-[#1E1E1E] text-[#F5F5F5] resize-none"
        rows="3"
      />

      <div className="flex flex-col sm:flex-row gap-3 mt-2">
        <button 
          type="submit" 
          className="btn-primary flex-1"
        >
          {initial ? 'Save' : 'Add'}
        </button>
        {initial && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-lg bg-[#4ECDC4] text-[#1C1C1E] font-semibold hover:bg-[#5EDDD3] transition flex-1"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
