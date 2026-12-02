import { Alert } from 'antd';
import { useCart } from '../CartContext';
import ratingData from './movie_ratings_languages.json';
import './cartdetail.css';

function CartPage() {
  const {cartItems,increaseQty,decreaseQty,removeFromCart,totalCount,totalAmount} = useCart();

  const ratingMap = {};
  ratingData.forEach((r) => {ratingMap[r._id] = r;});

  if (cartItems.length === 0) {
    return (
      <Alert className="alert-msg"
        title="Cart is empty"
        description="Click Add to cart on any movie to add tickets."
        type="info"
        showIcon
      />
    );
  }
  return (
    <div className="cart-layout">
      <div className="cart-items-section">
        <div className="cart-header">
          <h2>Shopping Cart</h2>
          <span className="price-col-label">Price</span>
        </div>
        {cartItems.map((item) => {
          const meta = ratingMap[item._id];
          const rating = meta?.rating || 'N/A';
          const language = meta?.language || 'N/A';
          const itemSubtotal = Number(item.ticketprice || 0) * item.qty;
          return (
            <div key={item._id} className="movies-list">
              <div className="cart-lhs">
                <img src={item.image} alt={item.title} className="movies-img"/>
              </div>
              <div className="cart-rhs">
                <h4 className='title'>{item.title}</h4>
                <p className='rat-lang'>{rating} | {language}</p>
                <p className='price'>Ticket Price: ₹{item.ticketprice}</p>
                <div className="cart-actions">
                  <button type="button" className="action-btn"  onClick={() => decreaseQty(item._id)}>
                    -
                  </button>
                  <span className='qty'>{item.qty}</span>
                  <button type="button" className="action-btn" onClick={() => increaseQty(item._id)}>
                    +
                  </button>
                  <button type="button" className="remove-btn" onClick={() => removeFromCart(item._id)}>
                    Remove
                  </button>
                </div>
              </div>
              <div className="item-price">
                <strong className='subtotal'>₹{itemSubtotal}</strong>
              </div>
            </div>
          );
        })}
      </div>
      <aside className="cart-summary-box">
        <h3 className='total-text'>Total ({totalCount} {totalCount === 1 ? 'item' : 'items'}):{' '}
          <span className='amount'>₹{totalAmount}</span>
        </h3>
        <button type="button" className="checkout-btn">
          Proceed to Book
        </button>
      </aside>
    </div>
  );
}

export default CartPage;