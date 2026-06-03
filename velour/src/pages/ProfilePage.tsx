import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, MapPin, ShoppingBag, Heart, ChevronRight, Package, CheckCircle, Truck, XCircle } from 'lucide-react';
import { useUserStore, useWishlistStore } from '../store';
import { formatPrice, formatDate } from '../utils';

type Tab = 'orders' | 'wishlist' | 'addresses' | 'profile';

const STATUS_CONFIG = {
  Processing: { icon: <Package size={14} />, color: 'text-velour-mocha', bg: 'bg-velour-mocha/10' },
  Shipped: { icon: <Truck size={14} />, color: 'text-blue-600', bg: 'bg-blue-50' },
  Delivered: { icon: <CheckCircle size={14} />, color: 'text-green-600', bg: 'bg-green-50' },
  Cancelled: { icon: <XCircle size={14} />, color: 'text-velour-rust', bg: 'bg-velour-rust/10' },
};

export const ProfilePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('orders');
  const { user, orders, addresses } = useUserStore();
  const { items: wishlistItems } = useWishlistStore();

  const TABS: { id: Tab; label: string; icon: React.ReactNode; count?: number }[] = [
    { id: 'orders', label: 'My Orders', icon: <ShoppingBag size={16} />, count: orders.length },
    { id: 'wishlist', label: 'Wishlist', icon: <Heart size={16} />, count: wishlistItems.length },
    { id: 'addresses', label: 'Addresses', icon: <MapPin size={16} />, count: addresses.length },
    { id: 'profile', label: 'Profile', icon: <User size={16} /> },
  ];

  return (
    <div className="max-w-screen-xl mx-auto px-4 md:px-8 py-10">
      {/* Header */}
      <div className="mb-8 flex items-center gap-4">
        <div className="w-14 h-14 bg-velour-espresso text-velour-cream flex items-center justify-center font-display text-2xl font-light">
          {user.name.charAt(0)}
        </div>
        <div>
          <h1 className="font-display text-3xl font-light text-velour-ink">{user.name}</h1>
          <p className="font-mono text-xs text-velour-stone">Member since {formatDate(user.joinedAt)}</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* ─── Sidebar Tabs ──────────────────────────────────────────── */}
        <aside className="md:w-56 shrink-0">
          <nav className="space-y-1">
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center justify-between px-4 py-3 text-left transition-all ${
                  activeTab === tab.id
                    ? 'bg-velour-ink text-velour-cream'
                    : 'text-velour-mocha hover:bg-velour-sand'
                }`}
              >
                <div className="flex items-center gap-3">
                  {tab.icon}
                  <span className="font-body text-sm">{tab.label}</span>
                </div>
                {tab.count !== undefined && (
                  <span className={`font-mono text-xs px-1.5 py-0.5 ${activeTab === tab.id ? 'bg-velour-cream/20' : 'bg-velour-sand'}`}>
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </aside>

        {/* ─── Tab Content ─────────────────────────────────────────── */}
        <div className="flex-1 min-w-0">

          {/* Orders */}
          {activeTab === 'orders' && (
            <div>
              <h2 className="font-mono text-xs tracking-widest uppercase text-velour-stone mb-5">Order History</h2>
              {orders.length === 0 ? (
                <div className="text-center py-16">
                  <ShoppingBag size={40} className="text-velour-sand mx-auto mb-4" />
                  <p className="font-body text-sm text-velour-stone">No orders yet. Time to shop!</p>
                  <Link to="/products" className="btn-primary mt-4 inline-block">Shop Now</Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map(order => {
                    const config = STATUS_CONFIG[order.status];
                    return (
                      <div key={order.id} className="border border-velour-sand p-5 hover:border-velour-stone transition-colors">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                          <div>
                            <p className="font-mono text-xs tracking-wider text-velour-ink font-medium">{order.id}</p>
                            <p className="font-body text-xs text-velour-stone mt-0.5">{formatDate(order.date)}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className={`inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 ${config.bg} ${config.color}`}>
                              {config.icon}
                              {order.status}
                            </span>
                            <span className="font-body text-sm font-medium text-velour-ink">{formatPrice(order.total)}</span>
                          </div>
                        </div>
                        {order.trackingId && (
                          <div className="flex items-center justify-between pt-3 border-t border-velour-sand/60">
                            <p className="font-mono text-[10px] text-velour-stone">
                              Tracking: <span className="text-velour-mocha">{order.trackingId}</span>
                            </p>
                            <button className="font-mono text-xs text-velour-mocha hover:text-velour-ink transition-colors flex items-center gap-1">
                              Track Order <ChevronRight size={12} />
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Wishlist */}
          {activeTab === 'wishlist' && (
            <div>
              <h2 className="font-mono text-xs tracking-widest uppercase text-velour-stone mb-5">Saved Items</h2>
              {wishlistItems.length === 0 ? (
                <div className="text-center py-16">
                  <Heart size={40} className="text-velour-sand mx-auto mb-4" />
                  <p className="font-body text-sm text-velour-stone mb-4">Nothing saved yet.</p>
                  <Link to="/products" className="btn-primary inline-block">Browse Collection</Link>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {wishlistItems.map(({ product }) => (
                    <Link key={product.id} to={`/product/${product.id}`} className="group block">
                      <div className="aspect-[3/4] overflow-hidden bg-velour-sand mb-2">
                        <img
                          src={product.images[0]?.url}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <p className="font-body text-sm text-velour-ink line-clamp-1">{product.name}</p>
                      <p className="font-body text-sm text-velour-mocha font-medium">{formatPrice(product.price)}</p>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Addresses */}
          {activeTab === 'addresses' && (
            <div>
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-mono text-xs tracking-widest uppercase text-velour-stone">Saved Addresses</h2>
                <button className="font-mono text-xs tracking-wider text-velour-mocha hover:text-velour-ink underline transition-colors">
                  + Add New
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {addresses.map(addr => (
                  <div key={addr.id} className={`p-5 border ${addr.isDefault ? 'border-velour-ink' : 'border-velour-sand'} relative`}>
                    {addr.isDefault && (
                      <span className="absolute top-3 right-3 font-mono text-[10px] tracking-wider bg-velour-ink text-velour-cream px-2 py-0.5">Default</span>
                    )}
                    <p className="font-mono text-xs tracking-widest uppercase text-velour-mocha mb-2">{addr.label}</p>
                    <p className="font-body text-sm font-medium text-velour-ink mb-1">{addr.name}</p>
                    <p className="font-body text-sm text-velour-mocha leading-relaxed">
                      {addr.line1}<br />
                      {addr.line2 && <>{addr.line2}<br /></>}
                      {addr.city}, {addr.state} — {addr.pincode}
                    </p>
                    <p className="font-body text-sm text-velour-stone mt-1">{addr.phone}</p>
                    <div className="flex gap-4 mt-3 pt-3 border-t border-velour-sand/60">
                      <button className="font-mono text-xs text-velour-mocha hover:text-velour-ink transition-colors">Edit</button>
                      {!addr.isDefault && (
                        <button className="font-mono text-xs text-velour-rust hover:text-velour-rust/70 transition-colors">Delete</button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Profile */}
          {activeTab === 'profile' && (
            <div>
              <h2 className="font-mono text-xs tracking-widest uppercase text-velour-stone mb-5">Account Information</h2>
              <div className="max-w-md space-y-4">
                {[
                  { label: 'Full Name', value: user.name },
                  { label: 'Email Address', value: user.email },
                  { label: 'Phone Number', value: user.phone },
                ].map(field => (
                  <div key={field.label}>
                    <label className="font-mono text-[10px] tracking-widest uppercase text-velour-stone block mb-1">
                      {field.label}
                    </label>
                    <input
                      type="text"
                      defaultValue={field.value}
                      className="input-field"
                      readOnly
                    />
                  </div>
                ))}

                <div className="pt-2 flex gap-3">
                  <button className="btn-primary">Save Changes</button>
                  <button className="btn-ghost">Change Password</button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
