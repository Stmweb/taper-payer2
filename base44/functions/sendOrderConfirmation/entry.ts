import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    if (user.role !== 'admin') return Response.json({ error: 'Forbidden' }, { status: 403 });

    const body = await req.json().catch(() => ({}));
    const orderId = body.order_id ?? body.event?.entity_id;
    if (!orderId) return Response.json({ error: 'order_id is required' }, { status: 400 });

    const order = await base44.asServiceRole.entities.OrderFormSubmission.get(orderId)
      .catch((e) => (e.status === 404 ? null : Promise.reject(e)));
    if (!order) return Response.json({ error: 'Order not found' }, { status: 404 });

    const to = order.sponsor_email || order.billing_contact_email || order.email_address;
    if (!to) return Response.json({ error: 'No contact email on this order' }, { status: 400 });

    const result = await base44.asServiceRole.integrations.Core.SendEmail({
      to,
      template_name: 'OrderConfirmation',
      category: 'transactional',
      variables: {
        partner_name: order.partner_name || 'there',
        contact_name: order.project_sponsor || order.billing_contact_name || order.partner_name || 'Partner',
        tier: order.monthly_minimum_tier || 'To be confirmed',
        billing_start: order.implementation_billing_start_date || 'To be confirmed',
        date_signed: order.date_signed || 'To be confirmed',
      },
    });

    return Response.json({ success: true, to, result });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}