/**
 * Per-image focal points and slot crop configuration.
 * Tuning `focus` ensures vessels/subjects stay centred inside fixed frames.
 */

export const IMAGE_META = {
  'h1-hero': { focus: '88% 49%', mobileFocus: '88% 49%', alt: 'Aerial view of a commercial tanker moving across deep blue open water' },
  'c2-commitment': { focus: '50% 20%', alt: 'Marine surveyor wearing a navy helmet and high-visibility vest inspecting deck fittings with a clipboard' },
  'd1-surveying': { focus: '50% 50%', alt: 'Bulk carrier hull, cargo hatch covers and deck cranes moored at berth' },
  'd2-assurance': { focus: '50% 50%', alt: 'Commercial oil and chemical tanker moored alongside a marine storage terminal jetty' },
  'd3-voyage': { focus: '50% 50%', alt: 'Modern commercial ship bridge interior with ECDIS and radar navigation displays at blue hour' },
  'p1-bridge': { focus: '50% 45%', alt: 'Maritime officer on the bridge looking ahead over the sea' },
  'p2-engine': { focus: '50% 50%', alt: 'Commercial ship engine room machinery' },
  'a1-port': { focus: '50% 50%', alt: 'Commercial container terminal at dusk' },
  'c1-dusk': { focus: '50% 50%', alt: 'Commercial vessel silhouetted against a calm evening sea horizon' },
}
