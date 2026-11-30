export const enquiryTypes = {
  general: {
    label: 'General enquiry',
    title: 'Discuss a partnership',
    description: 'Start a conversation about the proposed diesel access model.',
    locationLabel: 'Location',
  },
  mine: {
    label: 'Mine operator',
    title: 'Diesel supply for mines',
    description: 'Tell us about the diesel supply and on-site storage needs at your mine.',
    locationLabel: 'Site location',
    detail: {
      name: 'monthlyVolume',
      label: 'Estimated monthly diesel volume (litres)',
    },
  },
  trucking: {
    label: 'Trucking company',
    title: 'Trucking company enquiry',
    description:
      'Zimele supplies diesel. Under the proposed model, trucking companies could access it through participating mines.',
    locationLabel: 'Operating area',
    detail: {
      name: 'fleetSize',
      label: 'Fleet size (trucks)',
    },
  },
};

export function validateEnquiry(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = 'Enter a valid email address.';
  const type = enquiryTypes[values.type];
  if (type) {
    if (!values.organisation?.trim()) errors.organisation = 'Enter your company name.';
    if (!values.location?.trim()) errors.location = 'Enter your location.';
    const detail = type.detail;
    const amount = detail && values[detail.name]?.trim();
    if (amount && !/^[1-9]\d*$/.test(amount)) {
      errors[detail.name] = 'Enter a whole number greater than zero.';
    }
  }
  if (!values.message.trim()) errors.message = 'Tell us what you would like to discuss.';
  return errors;
}

export function createEnquiryText(values) {
  const lines = [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Company: ${values.organisation?.trim() || 'Not supplied'}`,
  ];
  const type = enquiryTypes[values.type];
  if (type) {
    lines.unshift(`Enquiry type: ${type.label}`);
    lines.push(`${type.locationLabel}: ${values.location.trim()}`);
    const detail = type.detail;
    const amount = detail && values[detail.name]?.trim();
    if (amount) lines.push(`${detail.label}: ${amount}`);
  }
  return `Partnership enquiry — Zimele Energy Group\n\n${lines.join('\n')}\n\n${values.message.trim()}`;
}
