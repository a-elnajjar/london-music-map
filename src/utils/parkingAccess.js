// How a parking lot's OpenStreetMap `access` tag is shown: a label for the
// hover text, and a group for the map colour. Lots with no tag are "unknown".
export const ACCESS_GROUPS = [
  { key: 'public', label: 'Public', color: '#15803d' },
  { key: 'restricted', label: 'Restricted (private, customers, permit)', color: '#b91c1c' },
  { key: 'unknown', label: 'Access unknown', color: '#6b7280' },
]

const ACCESS_TAGS = {
  yes: { label: 'Public', group: 'public' },
  permissive: { label: 'Public (owner can withdraw access)', group: 'public' },
  private: { label: 'Private', group: 'restricted' },
  customers: { label: 'Customers only', group: 'restricted' },
  destination: { label: 'Visitors only', group: 'restricted' },
  permit: { label: 'Permit holders only', group: 'restricted' },
  designated: { label: 'Reserved for specific users', group: 'restricted' },
  delivery: { label: 'Delivery only', group: 'restricted' },
  no: { label: 'No public access', group: 'restricted' },
}

export function getAccessLabel(place) {
  return ACCESS_TAGS[place.access]?.label ?? 'Access unknown'
}

export function getAccessColor(place) {
  const key = ACCESS_TAGS[place.access]?.group ?? 'unknown'
  return ACCESS_GROUPS.find((group) => group.key === key).color
}
