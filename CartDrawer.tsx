'use client'
import { useCart } from './CartContext'

export function CartDrawer({ open, onClose }: { open: boolean, onClose: () => void }) {
  const { items, removeItem, updateQty, totalPrice } = useCart()

  return (
    <div className={`fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
      <div className={`absolute inset-0 bg-black/30 transition ${open ? 'opacity-100' : 'opacity-0'}`} onClick={onClose}></div>
      <aside className={`absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl transition-transform ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-4 border-b flex items-center justify-between">
          <h2 className="text-lg font-semibold">Your Cart</h2>
          <button onClick={onClose} className="btn">Close</button>
        </div>
        <div className="p-4 space-y-4 overflow-y-auto h-[calc(100%-8rem)]">
          {items.length === 0 && <p className="text-sm text-neutral-600">Your cart is empty.</p>}
          {items.map(item => (
            <div key={item.slug} className="flex items-center justify-between border rounded-lg p-3">
              <div>
                <div className="font-medium">{item.name}</div>
                <div className="text-sm text-neutral-600">${"{item.price.toFixed(2)"} } • Qty:
                  <input
                    type="number"
                    min={1}
                    value={item.qty}
                    onChange={e => updateQty(item.slug, parseInt(e.target.value || '1'))}
                    className="ml-2 w-16 input inline-block"
                  />
                </div>
              </div>
              <button onClick={() => removeItem(item.slug)} className="btn">Remove</button>
            </div>
          ))}
        </div>
        <div className="p-4 border-t">
          <div className="flex items-center justify-between font-semibold">
            <span>Total</span>
            <span>${"{totalPrice.toFixed(2)}"}</span>
          </div>
          <button className="btn-primary w-full mt-3">Checkout (placeholder)</button>
        </div>
      </aside>
    </div>
  )
}
