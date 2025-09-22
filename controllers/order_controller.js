import order_model from '../models/order_model.js';
import User_Model from '../models/user_model.js';
import { sendMail } from '../utils/mailer.js';
import { asyncHandler } from '../utils/asynchandler.js';

// Create a new order
export const createOrder = asyncHandler(async (req, res) => {
	const order = new order_model(req.body);
	await order.save();

	// Find user email for confirmation
	let userEmail = '';
	let userName = '';
	if (order.user) {
		const user = await User_Model.findById(order.user);
		if (user) {
			userEmail = user.email;
			userName = user.name;
		}
	}
	// Fallback to shipping address email if available
	if (!userEmail && order.shippingAddress && order.shippingAddress.email) {
		userEmail = order.shippingAddress.email;
		userName = order.shippingAddress.fullName || '';
	}

  // Send confirmation email to customer
	if (userEmail) {
		const subject = 'Order Confirmation - Canton Store';
		const html = `
			<h2>Thank you for your order, ${userName || 'Customer'}!</h2>
			<p>Your order has been received and is being processed.</p>
			<p><strong>Order ID:</strong> ${order._id}</p>
			<p><strong>Total:</strong> PKR ${order.totalprice}</p>
			<p>We will notify you when your order is shipped.</p>
			<br>
			<p>Regards,<br>Canton Store Team</p>
		`;
    try { await sendMail(userEmail, subject, html); } catch (e) { console.error('Email to customer failed:', e?.message || e); }
	}

  // Send admin notification
  try {
    const adminTo = process.env.CONTACT_RECEIVER_EMAIL || process.env.EMAIL_USER;
    if (adminTo) {
      const adminSubject = `New Order: ${order._id}`;
      const itemsHtml = (order.orderItems || []).map((it) => `
        <tr>
          <td style="padding:6px 8px;border:1px solid #eee;">${it.name}</td>
          <td style="padding:6px 8px;border:1px solid #eee;">${it.qty}</td>
          <td style="padding:6px 8px;border:1px solid #eee;">PKR ${it.price}</td>
        </tr>`).join('');
      const adminHtml = `
        <h2>New Order Received</h2>
        <p><strong>Order ID:</strong> ${order._id}</p>
        <p><strong>Customer:</strong> ${userName || order?.shippingAddress?.fullName || ''} (${userEmail || order?.shippingAddress?.email || ''})</p>
        <table style="border-collapse:collapse;margin-top:8px;">
          <thead>
            <tr>
              <th style="padding:6px 8px;border:1px solid #eee;text-align:left;">Item</th>
              <th style="padding:6px 8px;border:1px solid #eee;text-align:left;">Qty</th>
              <th style="padding:6px 8px;border:1px solid #eee;text-align:left;">Price</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
          </tbody>
        </table>
        <p style="margin-top:8px;"><strong>Total:</strong> PKR ${order.totalprice}</p>
      `;
      await sendMail(adminTo, adminSubject, adminHtml);
    }
  } catch (e) {
    console.error('Admin order email failed:', e?.message || e);
  }

	res.status(201).json(order);
});

// Get all orders
export const getAllOrders = asyncHandler(async (req, res) => {
	const orders = await order_model.find();
	res.status(200).json(orders);
});

// Get a single order by ID
export const getOrderById = asyncHandler(async (req, res) => {
	const order = await order_model.findById(req.params.id);
	if (!order) {
		return res.status(404).json({ message: 'Order not found' });
	}
	res.status(200).json(order);
});

// Update an order by ID
export const updateOrder = asyncHandler(async (req, res) => {
    // Load previous order to detect status changes
    const existing = await order_model.findById(req.params.id);
    if (!existing) {
        return res.status(404).json({ message: 'Order not found' });
    }

    const previousStatus = existing.status;
    const updated = await order_model.findByIdAndUpdate(req.params.id, req.body, { new: true });

    // If status changed, notify customer
    if (req.body?.status && req.body.status !== previousStatus) {
        try {
            let userEmail = '';
            let userName = '';
            if (updated.user) {
                const user = await User_Model.findById(updated.user);
                if (user) {
                    userEmail = user.email;
                    userName = user.name;
                }
            }

            if (userEmail) {
                const subject = `Your order ${updated._id} is now ${updated.status}`;
                const html = `
                    <h2>Order Update</h2>
                    <p>Hi ${userName || 'Customer'},</p>
                    <p>Your order status has changed.</p>
                    <p><strong>Order ID:</strong> ${updated._id}</p>
                    <p><strong>Previous Status:</strong> ${previousStatus}</p>
                    <p><strong>New Status:</strong> ${updated.status}</p>
                    <br>
                    <p>Thank you for shopping with Canton Store.</p>
                `;
                await sendMail(userEmail, subject, html);
            }
        } catch (e) {
            console.error('Status change email failed:', e?.message || e);
        }
    }

    res.status(200).json(updated);
});

// Delete an order by ID
export const deleteOrder = asyncHandler(async (req, res) => {
	const order = await order_model.findByIdAndDelete(req.params.id);
	if (!order) {
		return res.status(404).json({ message: 'Order not found' });
	}
	res.status(200).json({ message: 'Order deleted' });
});
