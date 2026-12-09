import { render, screen } from '@testing-library/react';
import { IntlProvider } from '@openedx/frontend-base';

import ContactUsLink from '.';
import messages from './messages';

jest.mock('@src/data/services/lms/urls', () => ({
  baseAppUrl: jest.fn((url) => `http://lms.test${url}`),
}));

describe('ContactUsLink', () => {
  it('links to the LMS Contact Us page', () => {
    render(<IntlProvider locale="en"><ContactUsLink /></IntlProvider>);
    const link = screen.getByRole('link', { name: new RegExp(messages.contactUsHere.defaultMessage) });
    expect(link).toHaveAttribute('href', 'http://lms.test/support/contact_us');
  });
});
