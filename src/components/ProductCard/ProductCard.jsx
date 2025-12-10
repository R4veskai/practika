import React from "react";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ id, title, price, discont_price, image }) => {
  const navigate = useNavigate();
  const hasDiscount = discont_price && discont_price < price;
  
  const getImageUrl = (imgPath) => {
    if (!imgPath) {
      return "https://via.placeholder.com/300x300/CCCCCC/666666?text=No+Image";
    }
    if (imgPath.startsWith('http')) {
      return imgPath;
    }
    if (imgPath.includes('product_img') || imgPath.includes('category_img')) {
      return `http://localhost:3333/${imgPath}`;
    }
    return `http://localhost:3333${imgPath}`;
  };
  
  const handleClick = () => {
    if (id && id !== 'undefined') {
      navigate(`/product/${id}`);
    } else {
      console.error('Cannot navigate: Product ID is invalid:', id);
      // Можно показать alert или другое уведомление
      alert('Product information is not available');
    }
  };
  
  const imageUrl = getImageUrl(image);
  const discountPercentage = hasDiscount 
    ? Math.round(((price - discont_price) / price) * 100)
    : 0;

  return (
    <div 
      className="product-card"
      onClick={handleClick}
      style={{
        border: "1px solid #e0e0e0",
        borderRadius: "12px",
        padding: "15px",
        margin: "10px",
        cursor: "pointer",
        width: "250px",
        textAlign: "center",
        transition: "transform 0.3s, box-shadow 0.3s",
        backgroundColor: "white"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <div style={{ 
        height: "200px", 
        overflow: "hidden", 
        marginBottom: "15px",
        borderRadius: "8px",
        position: "relative"
      }}>
        {hasDiscount && (
          <div style={{
            position: "absolute",
            top: "10px",
            right: "10px",
            backgroundColor: "rgba(51, 153, 51, 1)",
            color: "white",
            padding: "4px 10px",
            borderRadius: "12px",
            fontSize: "12px",
            fontWeight: "bold",
            zIndex: "1"
          }}>
            -{discountPercentage}%
          </div>
        )}
        
        <img 
          src={imageUrl} 
          alt={title}
          style={{ 
            width: "100%", 
            height: "100%", 
            objectFit: "cover",
            transition: "transform 0.5s"
          }}
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/300x300/CCCCCC/666666?text=No+Image";
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "scale(1)";
          }}
        />
      </div>
      
      <h4 style={{ 
        fontSize: "16px", 
        marginBottom: "12px",
        minHeight: "48px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#333",
        fontWeight: "600"
      }}>
        {title}
      </h4>
      
      <div style={{ textAlign: "center" }}>
        {hasDiscount ? (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "20px" }}>
            <span style={{ 
              color: "#000000", 
              fontWeight: "600",
              fontSize: "20px"
            }}>
              ${discont_price}
            </span>
            <span style={{ 
              textDecoration: "line-through", 
              color: "#8B8B8B", 
              fontSize: "15px",
              fontWeight: "500"
            }}>
              ${price}
            </span>
          </div>
        ) : (
          <span style={{ 
            fontWeight: "300",
            fontSize: "30px",
            color: "#000000"
          }}>
            ${price}
          </span>
        )}
      </div>
    </div>
  );
};

export default ProductCard;