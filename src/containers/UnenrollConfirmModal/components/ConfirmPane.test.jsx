import { render, screen } from '@testing-library/react';
import { formatMessage } from 'testUtils';
import { getConfig } from '@edx/frontend-platform';
import { IntlProvider } from '@edx/frontend-platform/i18n';

import { reduxHooks } from 'hooks';
import { ConfirmPane } from './ConfirmPane';
import messages from './messages';

jest.mock('hooks', () => ({
  reduxHooks: {
    useCardCourseData: jest.fn(() => ({ courseName: 'course name' })),
    usePlatformSettingsData: jest.fn(() => ({})),
  },
}));
jest.mock('@edx/frontend-platform', () => ({
  getConfig: jest.fn(() => ({})),
}));
jest.mock('data/services/lms/urls', () => ({
  baseAppUrl: jest.fn((url) => `http://lms.test${url}`),
}));

const refundPolicyUrl = 'https://edx.test/edx-terms-service#refund-policy';
const billingEmail = 'billing@edx.test';

const props = {
  cardId: 'cardId',
  handleClose: jest.fn().mockName('props.handleClose'),
  handleConfirm: jest.fn().mockName('props.handleConfirm'),
};

const renderPane = () => render(<IntlProvider locale="en"><ConfirmPane {...props} /></IntlProvider>);

describe('UnenrollConfirmModal ConfirmPane', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    reduxHooks.usePlatformSettingsData.mockReturnValue({});
    getConfig.mockReturnValue({ REFUND_POLICY_URL: refundPolicyUrl });
  });
  describe('refund policy change is off', () => {
    beforeEach(() => {
      reduxHooks.usePlatformSettingsData.mockReturnValue({ refundPolicyChangeEnabled: false, billingEmail });
      renderPane();
    });
    it('renders title', () => {
      const header = screen.getByText(formatMessage(messages.confirmHeader));
      expect(header).toBeInTheDocument();
    });
    it('renders cancel button', () => {
      const cancelButton = screen.getByRole('button', { name: formatMessage(messages.confirmCancel) });
      expect(cancelButton).toBeInTheDocument();
    });
    it('renders unenroll button', () => {
      const unenrollButton = screen.getByRole('button', { name: formatMessage(messages.confirmUnenroll) });
      expect(unenrollButton).toBeInTheDocument();
    });
    it('does not render the refund notice', () => {
      expect(screen.queryByTestId('refund-policy-notice')).not.toBeInTheDocument();
    });
  });
  describe('refund policy change is on', () => {
    it('renders the notice with Contact Us, billing email and Refund Policy links', () => {
      reduxHooks.usePlatformSettingsData.mockReturnValue({ refundPolicyChangeEnabled: true, billingEmail });
      renderPane();
      const notice = screen.getByTestId('refund-policy-notice');
      // Paragon adds screen-reader text ("in a new tab") inside new-tab links, so check the copy in pieces.
      expect(notice).toHaveTextContent('Refunds for un-enrollments are no longer processed automatically. Please contact us here');
      expect(notice).toHaveTextContent(`or email us at ${billingEmail} for a course or program refund. See our Refund Policy`);
      expect(notice).toHaveTextContent('for details.');
      expect(screen.getByRole('link', { name: /contact us here/ }))
        .toHaveAttribute('href', 'http://lms.test/support/contact_us');
      expect(screen.getByRole('link', { name: billingEmail }))
        .toHaveAttribute('href', `mailto:${billingEmail}`);
      expect(screen.getByRole('link', { name: /Refund Policy/ }))
        .toHaveAttribute('href', refundPolicyUrl);
    });
    it('leaves out the email sentence when no billing email is configured', () => {
      reduxHooks.usePlatformSettingsData.mockReturnValue({ refundPolicyChangeEnabled: true });
      renderPane();
      const notice = screen.getByTestId('refund-policy-notice');
      expect(notice).toHaveTextContent('Please contact us here');
      expect(notice).toHaveTextContent('for a course or program refund.');
      expect(notice).not.toHaveTextContent('email us');
      expect(screen.queryByRole('link', { name: /@/ })).not.toBeInTheDocument();
    });
    it('shows Refund Policy as plain text when REFUND_POLICY_URL is not set', () => {
      getConfig.mockReturnValue({});
      reduxHooks.usePlatformSettingsData.mockReturnValue({ refundPolicyChangeEnabled: true, billingEmail });
      renderPane();
      expect(screen.getByTestId('refund-policy-notice')).toHaveTextContent('See our Refund Policy for details.');
      expect(screen.queryByRole('link', { name: /Refund Policy/ })).not.toBeInTheDocument();
    });
  });
});
