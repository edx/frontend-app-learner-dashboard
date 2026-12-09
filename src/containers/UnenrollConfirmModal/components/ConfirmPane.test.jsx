import { render, screen } from '@testing-library/react';
import { formatMessage } from '@src/testUtils';
import { IntlProvider, getAppConfig } from '@openedx/frontend-base';
import { useCourseData } from '@src/hooks';
import { useInitializeLearnerHome } from '@src/data/hooks';

import { ConfirmPane } from './ConfirmPane';
import messages from './messages';

jest.mock('@src/hooks', () => ({
  useCourseData: jest.fn(),
}));
jest.mock('@src/data/hooks', () => ({
  useInitializeLearnerHome: jest.fn(),
}));
jest.mock('@openedx/frontend-base', () => ({
  ...jest.requireActual('@openedx/frontend-base'),
  getAppConfig: jest.fn(() => ({})),
}));
jest.mock('@src/data/services/lms/urls', () => ({
  baseAppUrl: jest.fn((url) => `http://lms.test${url}`),
}));

const refundPolicyUrl = 'https://edx.test/edx-terms-service#refund-policy';
const billingEmail = 'billing@edx.test';

const props = {
  cardId: 'cardId',
  handleClose: jest.fn().mockName('props.handleClose'),
  handleConfirm: jest.fn().mockName('props.handleConfirm'),
};

const mockPlatformSettings = (platformSettings) => {
  useInitializeLearnerHome.mockReturnValue({ data: { platformSettings } });
};
const renderPane = () => render(<IntlProvider locale="en"><ConfirmPane {...props} /></IntlProvider>);

describe('UnenrollConfirmModal ConfirmPane', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useCourseData.mockReturnValue({ course: { courseName: 'Test Course' } });
    mockPlatformSettings({});
    getAppConfig.mockReturnValue({ REFUND_POLICY_URL: refundPolicyUrl });
  });
  describe('refund policy change is off', () => {
    beforeEach(() => {
      mockPlatformSettings({ refundPolicyChangeEnabled: false, billingEmail });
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
  it('does not render the refund notice before the learner home data loads', () => {
    useInitializeLearnerHome.mockReturnValue({ data: undefined });
    renderPane();
    expect(screen.queryByTestId('refund-policy-notice')).not.toBeInTheDocument();
  });
  describe('refund policy change is on', () => {
    it('renders the notice with Contact Us, billing email and Refund Policy links', () => {
      mockPlatformSettings({ refundPolicyChangeEnabled: true, billingEmail });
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
      mockPlatformSettings({ refundPolicyChangeEnabled: true });
      renderPane();
      const notice = screen.getByTestId('refund-policy-notice');
      expect(notice).toHaveTextContent('Please contact us here');
      expect(notice).toHaveTextContent('for a course or program refund.');
      expect(notice).not.toHaveTextContent('email us');
      expect(screen.queryByRole('link', { name: /@/ })).not.toBeInTheDocument();
    });
    it('shows Refund Policy as plain text when REFUND_POLICY_URL is not set', () => {
      getAppConfig.mockReturnValue({});
      mockPlatformSettings({ refundPolicyChangeEnabled: true, billingEmail });
      renderPane();
      expect(screen.getByTestId('refund-policy-notice')).toHaveTextContent('See our Refund Policy for details.');
      expect(screen.queryByRole('link', { name: /Refund Policy/ })).not.toBeInTheDocument();
    });
  });
});
