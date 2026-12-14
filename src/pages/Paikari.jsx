import { useMemo, useState } from "react";
import {
  ShoppingCart,
  MessageCircle,
  Check,
  Eye,
  X,
  Search,
  Plus,
  Minus,
  Package,
  ShieldCheck,
  Truck,
  ArrowRight,
} from "lucide-react";
import { useCart } from "../context/useCart";

const WHATSAPP_NUMBER = "8801838041204";

const sampleProducts = [
  {
    id: 1,
    name: "কালোজিরার মধু",
    category: "খাদ্যপণ্য",
    price: 650,
    wholesalePrice: 550,
    minOrder: 5,
    stock: 1000,
    unit: "কেজি",
    description:
      "প্রাকৃতিক কালোজিরার ফুল থেকে সংগ্রহ করা সুস্বাদু মধু। পাইকারি ক্রয়ের জন্য বিশেষ মূল্য।",
    image:
      "https://images.unsplash.com/photo-1587049352851-8d4e89133924?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 2,
    name: "সরিষার তেল",
    category: "খাদ্যপণ্য",
    price: 300,
    wholesalePrice: 260,
    minOrder: 10,
    stock: 1000,
    unit: "লিটার",
    description:
      "বাছাইকৃত সরিষা থেকে তৈরি সুগন্ধযুক্ত সরিষার তেল। পাইকারি ক্রয়ে থাকছে বিশেষ মূল্য।",
    image:
      "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 3,
    name: "খাঁটি ঘি",
    category: "খাদ্যপণ্য",
    price: 900,
    wholesalePrice: 800,
    minOrder: 5,
    stock: 1000,
    unit: "কেজি",
    description:
      "সুস্বাদু ও সুগন্ধযুক্ত ঘি। পরিবার ও ব্যবসায়িক ব্যবহারের জন্য উপযোগী।",
    image:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=85",
  },
];

const formatPrice = (price) => `৳${Number(price).toLocaleString("en-IN")}`;

const Paikari = () => {
  const { addToCart } = useCart();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("সব পণ্য");
  const [quantities, setQuantities] = useState({});
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  const categories = [
    "সব পণ্য",
    ...new Set(sampleProducts.map((product) => product.category)),
  ];

  const filteredProducts = useMemo(() => {
    return sampleProducts.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === "সব পণ্য" || product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const getQuantity = (product) => quantities[product.id] ?? product.minOrder;

  const updateQuantity = (product, change) => {
    setQuantities((previous) => {
      const current = previous[product.id] ?? product.minOrder;

      const next = Math.max(
        product.minOrder,
        Math.min(product.stock, current + change),
      );

      return {
        ...previous,
        [product.id]: next,
      };
    });
  };

  const handleQuantityChange = (product, value) => {
    const parsedValue = Number(value);

    setQuantities((previous) => ({
      ...previous,
      [product.id]: Math.max(
        product.minOrder,
        Math.min(
          product.stock,
          Number.isFinite(parsedValue) ? parsedValue : product.minOrder,
        ),
      ),
    }));
  };

  const handleAddToCart = (product) => {
    const quantity = getQuantity(product);

    const cartProduct = {
      ...product,
      id: `wholesale-${product.id}`,
      originalProductId: product.id,
      price: product.wholesalePrice,
      isWholesale: true,
      stock: product.stock,
      minOrder: product.minOrder,
    };

    const result = addToCart(cartProduct, quantity);

    if (result) {
      setSuccessMessage(`${product.name} কার্টে যোগ হয়েছে!`);

      window.setTimeout(() => {
        setSuccessMessage("");
      }, 2500);
    } else {
      setSuccessMessage("পণ্যটি কার্টে যোগ করা সম্ভব হয়নি।");
      window.setTimeout(() => setSuccessMessage(""), 2500);
    }
  };

  const handleWhatsAppOrder = (product) => {
    const quantity = getQuantity(product);

    const message = [
      "আসসালামু আলাইকুম,",
      "আমি পাইকারি পণ্য অর্ডার করতে চাই।",
      "",
      `পণ্য: ${product.name}`,
      `পরিমাণ: ${quantity} ${product.unit}`,
      `পাইকারি মূল্য: ${formatPrice(product.wholesalePrice)}`,
      `মোট: ${formatPrice(product.wholesalePrice * quantity)}`,
    ].join("\n");

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <main className="wholesale-page">
      <style>{`
        .wholesale-page {
          --primary: #176b45;
          --primary-dark: #105237;
          --soft-green: #eaf5ee;
          --text: #17251d;
          --muted: #718078;
          --border: #e8eee9;
          background: #f8faf8;
          color: var(--text);
          min-height: 100vh;
          padding-bottom: 70px;
        }

        .wholesale-page * {
          box-sizing: border-box;
        }

        .wholesale-container {
          width: min(1180px, calc(100% - 36px));
          margin: 0 auto;
        }

        .wholesale-hero {
          position: relative;
          overflow: hidden;
          padding: 65px 0;
          background: linear-gradient(115deg, #103f2d, #176b45 65%, #26865a);
          color: white;
        }

        .wholesale-hero::before,
        .wholesale-hero::after {
          content: "";
          position: absolute;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 50%;
          pointer-events: none;
        }

        .wholesale-hero::before {
          width: 400px;
          height: 400px;
          right: -90px;
          top: -210px;
        }

        .wholesale-hero::after {
          width: 300px;
          height: 300px;
          right: 90px;
          bottom: -240px;
        }

        .wholesale-hero-content {
          position: relative;
          z-index: 1;
          max-width: 700px;
        }

        .wholesale-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 14px;
          border: 1px solid rgba(255,255,255,.25);
          border-radius: 50px;
          background: rgba(255,255,255,.1);
          font-size: 13px;
          margin-bottom: 20px;
        }

        .wholesale-hero h1 {
          margin: 0 0 15px;
          font-size: clamp(30px, 5vw, 48px);
          line-height: 1.25;
          font-weight: 800;
          letter-spacing: -.8px;
        }

        .wholesale-hero p {
          max-width: 590px;
          margin: 0;
          color: rgba(255,255,255,.85);
          font-size: 16px;
          line-height: 1.9;
        }

        .wholesale-benefits {
          display: flex;
          flex-wrap: wrap;
          gap: 22px;
          margin-top: 28px;
        }

        .wholesale-benefit {
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 14px;
          color: rgba(255,255,255,.95);
        }

        .wholesale-benefit svg {
          color: #b9f3cf;
        }

        .wholesale-content {
          padding-top: 42px;
        }

        .wholesale-section-heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 25px;
        }

        .wholesale-section-heading h2 {
          margin: 0 0 7px;
          font-size: clamp(23px, 3vw, 30px);
          font-weight: 800;
        }

        .wholesale-section-heading p {
          margin: 0;
          color: var(--muted);
          font-size: 14px;
        }

        .wholesale-product-count {
          padding: 9px 14px;
          border-radius: 30px;
          background: var(--soft-green);
          color: var(--primary);
          font-size: 13px;
          font-weight: 700;
          white-space: nowrap;
        }

        .wholesale-toolbar {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 25px;
        }

        .wholesale-search {
          flex: 1;
          position: relative;
        }

        .wholesale-search svg {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: #8b9990;
        }

        .wholesale-search input {
          width: 100%;
          height: 48px;
          padding: 0 15px 0 45px;
          border: 1px solid var(--border);
          border-radius: 10px;
          background: white;
          outline: none;
          color: var(--text);
          font-size: 14px;
          transition: .2s;
        }

        .wholesale-search input:focus {
          border-color: var(--primary);
          box-shadow: 0 0 0 3px rgba(23,107,69,.08);
        }

        .wholesale-categories {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
          margin-bottom: 27px;
        }

        .wholesale-category-btn {
          padding: 10px 17px;
          border: 1px solid var(--border);
          border-radius: 30px;
          background: white;
          color: #65736a;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: .2s;
        }

        .wholesale-category-btn:hover,
        .wholesale-category-btn.active {
          background: var(--primary);
          border-color: var(--primary);
          color: white;
        }

        .wholesale-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
        }

        .wholesale-card {
          min-width: 0;
          overflow: hidden;
          border: 1px solid var(--border);
          border-radius: 16px;
          background: white;
          transition: transform .25s, box-shadow .25s;
        }

        .wholesale-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 35px rgba(20,55,35,.09);
        }

        .wholesale-image-wrap {
          position: relative;
          height: 225px;
          overflow: hidden;
          background: #edf3ed;
        }

        .wholesale-image-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform .45s;
        }

        .wholesale-card:hover .wholesale-image-wrap img {
          transform: scale(1.06);
        }

        .wholesale-image-badge {
          position: absolute;
          top: 14px;
          left: 14px;
          padding: 7px 11px;
          border-radius: 30px;
          background: white;
          color: var(--primary);
          font-size: 11px;
          font-weight: 800;
          box-shadow: 0 3px 12px rgba(0,0,0,.08);
        }

        .wholesale-stock {
          position: absolute;
          right: 13px;
          bottom: 13px;
          padding: 7px 10px;
          border-radius: 7px;
          background: rgba(16,38,25,.82);
          color: white;
          font-size: 11px;
        }

        .wholesale-card-body {
          padding: 19px;
        }

        .wholesale-category-label {
          display: inline-block;
          margin-bottom: 8px;
          color: var(--primary);
          font-size: 12px;
          font-weight: 700;
        }

        .wholesale-card h3 {
          margin: 0 0 8px;
          font-size: 19px;
          font-weight: 800;
        }

        .wholesale-description {
          min-height: 44px;
          margin: 0 0 16px;
          color: var(--muted);
          font-size: 12px;
          line-height: 1.8;
        }

        .wholesale-price-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 13px 0;
          border-top: 1px solid #f0f3f0;
          border-bottom: 1px solid #f0f3f0;
        }

        .wholesale-price-label {
          display: block;
          margin-bottom: 4px;
          color: var(--muted);
          font-size: 11px;
        }

        .wholesale-price {
          color: var(--primary);
          font-size: 23px;
          font-weight: 800;
        }

        .wholesale-old-price {
          color: #9aa49d;
          font-size: 12px;
          text-decoration: line-through;
        }

        .wholesale-min-order {
          text-align: right;
          color: #68766d;
          font-size: 11px;
          line-height: 1.8;
        }

        .wholesale-quantity-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin: 16px 0;
        }

        .wholesale-quantity-label {
          color: #66746b;
          font-size: 12px;
          font-weight: 600;
        }

        .wholesale-quantity {
          display: flex;
          align-items: center;
          height: 35px;
          overflow: hidden;
          border: 1px solid var(--border);
          border-radius: 8px;
        }

        .wholesale-quantity button {
          display: grid;
          place-items: center;
          width: 34px;
          height: 35px;
          border: 0;
          background: #f5f8f5;
          color: var(--primary);
          cursor: pointer;
        }

        .wholesale-quantity input {
          width: 48px;
          height: 35px;
          padding: 0;
          border: 0;
          outline: none;
          text-align: center;
          font-size: 13px;
          font-weight: 700;
          color: var(--text);
        }

        .wholesale-total {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 14px;
          color: #66746b;
          font-size: 12px;
        }

        .wholesale-total strong {
          color: var(--text);
          font-size: 16px;
        }

        .wholesale-card-actions {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 9px;
        }

        .wholesale-action-btn {
          min-height: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          border: 0;
          border-radius: 9px;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          transition: .2s;
        }

        .wholesale-cart-btn {
          background: var(--primary);
          color: white;
        }

        .wholesale-cart-btn:hover {
          background: var(--primary-dark);
        }

        .wholesale-details-btn {
          border: 1px solid var(--border);
          background: white;
          color: #4f6055;
        }

        .wholesale-details-btn:hover {
          background: var(--soft-green);
          color: var(--primary);
        }

        .wholesale-whatsapp-btn {
          grid-column: 1 / -1;
          background: #eaf8ef;
          color: #168347;
        }

        .wholesale-whatsapp-btn:hover {
          background: #d9f1e1;
        }

        .wholesale-empty {
          grid-column: 1 / -1;
          padding: 60px 20px;
          border: 1px dashed #d7e2d9;
          border-radius: 15px;
          background: white;
          text-align: center;
          color: var(--muted);
        }

        .wholesale-empty svg {
          margin-bottom: 12px;
          color: #9aaa9f;
        }

        .wholesale-empty h3 {
          margin: 0 0 7px;
          color: var(--text);
        }

        .wholesale-empty p {
          margin: 0;
          font-size: 13px;
        }

        .wholesale-info-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
          margin-top: 55px;
        }

        .wholesale-info-card {
          display: flex;
          align-items: flex-start;
          gap: 13px;
          padding: 21px;
          border: 1px solid var(--border);
          border-radius: 13px;
          background: white;
        }

        .wholesale-info-icon {
          display: grid;
          place-items: center;
          flex-shrink: 0;
          width: 42px;
          height: 42px;
          border-radius: 11px;
          background: var(--soft-green);
          color: var(--primary);
        }

        .wholesale-info-card h4 {
          margin: 0 0 6px;
          font-size: 14px;
        }

        .wholesale-info-card p {
          margin: 0;
          color: var(--muted);
          font-size: 12px;
          line-height: 1.7;
        }

        .wholesale-toast {
          position: fixed;
          z-index: 1000;
          right: 22px;
          bottom: 22px;
          display: flex;
          align-items: center;
          gap: 10px;
          max-width: calc(100% - 36px);
          padding: 14px 19px;
          border-radius: 10px;
          background: #155c3b;
          color: white;
          box-shadow: 0 8px 30px rgba(0,0,0,.17);
          font-size: 13px;
          font-weight: 600;
          animation: wholesale-toast-in .25s ease;
        }

        @keyframes wholesale-toast-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .wholesale-modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 1100;
          display: grid;
          place-items: center;
          padding: 18px;
          background: rgba(12,27,18,.65);
          backdrop-filter: blur(4px);
        }

        .wholesale-modal {
          position: relative;
          display: grid;
          grid-template-columns: 1fr 1fr;
          width: min(760px, 100%);
          max-height: 90vh;
          overflow: auto;
          border-radius: 17px;
          background: white;
          box-shadow: 0 20px 70px rgba(0,0,0,.25);
        }

        .wholesale-modal-image {
          min-height: 350px;
        }

        .wholesale-modal-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .wholesale-modal-content {
          padding: 35px 28px;
        }

        .wholesale-modal-close {
          position: absolute;
          z-index: 2;
          top: 12px;
          right: 12px;
          display: grid;
          place-items: center;
          width: 35px;
          height: 35px;
          border: 0;
          border-radius: 50%;
          background: white;
          color: #26372c;
          box-shadow: 0 2px 10px rgba(0,0,0,.12);
          cursor: pointer;
        }

        .wholesale-modal-content h2 {
          margin: 8px 0 12px;
          font-size: 25px;
        }

        .wholesale-modal-content p {
          color: var(--muted);
          font-size: 13px;
          line-height: 1.9;
        }

        .wholesale-modal-price {
          margin: 20px 0;
          color: var(--primary);
          font-size: 28px;
          font-weight: 800;
        }

        .wholesale-modal-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
          margin: 15px 0 22px;
        }

        .wholesale-modal-meta span {
          padding: 8px 11px;
          border-radius: 7px;
          background: var(--soft-green);
          color: var(--primary);
          font-size: 11px;
          font-weight: 700;
        }

        .wholesale-modal-order {
          width: 100%;
          min-height: 45px;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          border: 0;
          border-radius: 9px;
          background: var(--primary);
          color: white;
          font-weight: 700;
          cursor: pointer;
        }

        @media (max-width: 900px) {
          .wholesale-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .wholesale-image-wrap {
            height: 205px;
          }
        }

        @media (max-width: 600px) {
          .wholesale-container {
            width: min(100% - 26px, 450px);
          }

          .wholesale-hero {
            padding: 45px 0;
          }

          .wholesale-hero p {
            font-size: 14px;
          }

          .wholesale-benefits {
            gap: 13px;
          }

          .wholesale-benefit {
            font-size: 12px;
          }

          .wholesale-content {
            padding-top: 30px;
          }

          .wholesale-section-heading {
            align-items: flex-start;
            flex-direction: column;
            gap: 12px;
          }

          .wholesale-toolbar {
            margin-bottom: 17px;
          }

          .wholesale-categories {
            flex-wrap: nowrap;
            overflow-x: auto;
            padding-bottom: 7px;
          }

          .wholesale-category-btn {
            flex-shrink: 0;
          }

          .wholesale-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .wholesale-image-wrap {
            height: 230px;
          }

          .wholesale-card-body {
            padding: 16px;
          }

          .wholesale-description {
            min-height: auto;
          }

          .wholesale-info-grid {
            grid-template-columns: 1fr;
            gap: 12px;
            margin-top: 35px;
          }

          .wholesale-modal {
            grid-template-columns: 1fr;
            max-width: 420px;
          }

          .wholesale-modal-image {
            min-height: 210px;
            height: 210px;
          }

          .wholesale-modal-content {
            padding: 22px;
          }

          .wholesale-modal-content h2 {
            font-size: 21px;
          }

          .wholesale-toast {
            right: 13px;
            bottom: 13px;
          }
        }
      `}</style>

      {/* Hero Section */}
      <section className="wholesale-hero">
        <div className="wholesale-container">
          <div className="wholesale-hero-content">
            <div className="wholesale-eyebrow">
              <Package size={15} />
              পাইকারি পণ্য বিক্রয়
            </div>

            <h1>পাইকারি কেনাকাটা, আরও সাশ্রয়ী দামে</h1>

            <p>
              ব্যবসা কিংবা ব্যক্তিগত প্রয়োজনে বেছে নিন মানসম্মত পণ্য। বেশি
              পরিমাণে কিনুন, উপভোগ করুন বিশেষ পাইকারি মূল্য।
            </p>

            <div className="wholesale-benefits">
              <div className="wholesale-benefit">
                <Check size={17} />
                বিশেষ পাইকারি মূল্য
              </div>

              <div className="wholesale-benefit">
                <Check size={17} />
                মানসম্মত পণ্য
              </div>

              <div className="wholesale-benefit">
                <Check size={17} />
                সহজ অর্ডার ব্যবস্থা
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="wholesale-container wholesale-content">
        <div className="wholesale-section-heading">
          <div>
            <h2>আমাদের পাইকারি পণ্য</h2>
            <p>আপনার প্রয়োজন অনুযায়ী পণ্য বেছে নিন।</p>
          </div>

          <div className="wholesale-product-count">
            {filteredProducts.length} টি পণ্য
          </div>
        </div>

        <div className="wholesale-toolbar">
          <div className="wholesale-search">
            <Search size={18} />
            <input
              type="search"
              placeholder="পণ্যের নাম দিয়ে খুঁজুন..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              aria-label="পণ্য খুঁজুন"
            />
          </div>
        </div>

        <div className="wholesale-categories">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`wholesale-category-btn ${
                selectedCategory === category ? "active" : ""
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="wholesale-grid">
          {filteredProducts.length === 0 ? (
            <div className="wholesale-empty">
              <Package size={38} />
              <h3>কোনো পণ্য পাওয়া যায়নি</h3>
              <p>অন্য কোনো নাম দিয়ে সার্চ করে দেখুন।</p>
            </div>
          ) : (
            filteredProducts.map((product) => {
              const quantity = getQuantity(product);
              const total = quantity * product.wholesalePrice;

              return (
                <article className="wholesale-card" key={product.id}>
                  <div className="wholesale-image-wrap">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.src =
                          "https://placehold.co/900x600/eaf5ee/176b45?text=Product+Image";
                      }}
                    />

                    <span className="wholesale-image-badge">পাইকারি মূল্য</span>

                    <span className="wholesale-stock">
                      স্টক: {product.stock} {product.unit}
                    </span>
                  </div>

                  <div className="wholesale-card-body">
                    <span className="wholesale-category-label">
                      {product.category}
                    </span>

                    <h3>{product.name}</h3>

                    <p className="wholesale-description">
                      {product.description}
                    </p>

                    <div className="wholesale-price-row">
                      <div>
                        <span className="wholesale-price-label">
                          পাইকারি মূল্য
                        </span>

                        <div className="wholesale-price">
                          {formatPrice(product.wholesalePrice)}
                        </div>

                        <span className="wholesale-old-price">
                          {formatPrice(product.price)}
                        </span>
                      </div>

                      <div className="wholesale-min-order">
                        সর্বনিম্ন অর্ডার
                        <br />
                        <strong>
                          {product.minOrder} {product.unit}
                        </strong>
                      </div>
                    </div>

                    <div className="wholesale-quantity-row">
                      <span className="wholesale-quantity-label">
                        পরিমাণ ({product.unit})
                      </span>

                      <div className="wholesale-quantity">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product, -1)}
                          aria-label="পরিমাণ কমান"
                        >
                          <Minus size={14} />
                        </button>

                        <input
                          type="number"
                          min={product.minOrder}
                          max={product.stock}
                          value={quantity}
                          onChange={(event) =>
                            handleQuantityChange(product, event.target.value)
                          }
                          aria-label={`${product.name} এর পরিমাণ`}
                        />

                        <button
                          type="button"
                          onClick={() => updateQuantity(product, 1)}
                          aria-label="পরিমাণ বাড়ান"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>

                    <div className="wholesale-total">
                      <span>মোট মূল্য</span>
                      <strong>{formatPrice(total)}</strong>
                    </div>

                    <div className="wholesale-card-actions">
                      <button
                        type="button"
                        className="wholesale-action-btn wholesale-cart-btn"
                        onClick={() => handleAddToCart(product)}
                      >
                        <ShoppingCart size={15} />
                        কার্টে যোগ
                      </button>

                      <button
                        type="button"
                        className="wholesale-action-btn wholesale-details-btn"
                        onClick={() => setSelectedProduct(product)}
                      >
                        <Eye size={15} />
                        বিস্তারিত
                      </button>

                      <button
                        type="button"
                        className="wholesale-action-btn wholesale-whatsapp-btn"
                        onClick={() => handleWhatsAppOrder(product)}
                      >
                        <MessageCircle size={16} />
                        WhatsApp-এ অর্ডার
                      </button>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* Information */}
        <div className="wholesale-info-grid">
          <div className="wholesale-info-card">
            <div className="wholesale-info-icon">
              <ShieldCheck size={21} />
            </div>
            <div>
              <h4>মানসম্মত পণ্য</h4>
              <p>পণ্য নির্বাচন ও মানের বিষয়ে আমরা যত্নশীল।</p>
            </div>
          </div>

          <div className="wholesale-info-card">
            <div className="wholesale-info-icon">
              <Truck size={21} />
            </div>
            <div>
              <h4>সারা বাংলাদেশে ডেলিভারি</h4>
              <p>আপনার ঠিকানায় পণ্য পৌঁছে দেওয়ার ব্যবস্থা।</p>
            </div>
          </div>

          <div className="wholesale-info-card">
            <div className="wholesale-info-icon">
              <MessageCircle size={21} />
            </div>
            <div>
              <h4>সহজ যোগাযোগ</h4>
              <p>অর্ডার ও পণ্যের বিষয়ে WhatsApp-এ যোগাযোগ করুন।</p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Message */}
      {successMessage && (
        <div className="wholesale-toast" role="status">
          <Check size={18} />
          {successMessage}
        </div>
      )}

      {/* Product Details Modal */}
      {selectedProduct && (
        <div
          className="wholesale-modal-overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="wholesale-modal"
            role="dialog"
            aria-modal="true"
            aria-label="পণ্যের বিস্তারিত"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="wholesale-modal-close"
              onClick={() => setSelectedProduct(null)}
              aria-label="বন্ধ করুন"
            >
              <X size={19} />
            </button>

            <div className="wholesale-modal-image">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                onError={(event) => {
                  event.currentTarget.src =
                    "https://placehold.co/900x600/eaf5ee/176b45?text=Product+Image";
                }}
              />
            </div>

            <div className="wholesale-modal-content">
              <span className="wholesale-category-label">
                {selectedProduct.category}
              </span>

              <h2>{selectedProduct.name}</h2>

              <p>{selectedProduct.description}</p>

              <div className="wholesale-modal-price">
                {formatPrice(selectedProduct.wholesalePrice)}
                <span style={{ fontSize: "13px", fontWeight: 500 }}>
                  {" "}
                  / {selectedProduct.unit}
                </span>
              </div>

              <div className="wholesale-modal-meta">
                <span>
                  সর্বনিম্ন: {selectedProduct.minOrder} {selectedProduct.unit}
                </span>

                <span>
                  স্টক: {selectedProduct.stock} {selectedProduct.unit}
                </span>
              </div>

              <button
                type="button"
                className="wholesale-modal-order"
                onClick={() => {
                  handleWhatsAppOrder(selectedProduct);
                  setSelectedProduct(null);
                }}
              >
                <MessageCircle size={17} />
                WhatsApp-এ অর্ডার করুন
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Paikari;
