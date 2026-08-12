import { MERCADOLIBRE_URL } from '../config/site'

/**
 * Unified handler for every purchase CTA.
 *
 * `data-track-action` is read from the button's dataset so GA4 / GTM / Meta Pixel
 * can be wired up later without touching markup: use a data attribute selector
 * (e.g. `[data-track-action]`) in your tag manager.
 */
export function trackPurchaseClick(action = 'buy_click') {
  if (typeof window === 'undefined' || !window.dataLayer) {
    window.dataLayer = []
  }

  const data = {
    event: 'purchase_click',
    action,
    destination: 'mercadolibre',
    url: MERCADOLIBRE_URL,
    product: 'ebook-guia-alimentacion-saludable',
  }

  window.dataLayer.push(data)

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'purchase_click', {
      action,
      destination: 'mercadolibre',
      product: data.product,
    })
  }

  if (typeof window.fbq === 'function') {
    window.fbq('track', 'InitiateCheckout', {
      content_name: 'Ebook Guía de Alimentación Saludable',
      content_type: 'product',
      currency: 'ARS',
      contents: [{ id: 'ebook-alimentacion-saludable', quantity: 1 }],
    })
  }
}
