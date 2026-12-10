import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { IntlProvider, getAppConfig } from '@openedx/frontend-base';

import { acknowledgeRefundPolicyNotice, getRefundPolicyNotice } from './data/api';
import messages from './messages';
import RefundPolicyNotice from './RefundPolicyNotice';

jest.mock('./data/api');
jest.mock('@openedx/frontend-base', () => ({
  ...jest.requireActual('@openedx/frontend-base'),
  getAppConfig: jest.fn(() => ({})),
  logError: jest.fn(),
}));

const NOTICE = { show: true, noticeId: 7, body: 'Refund rules are changing.' };

const renderNotice = () => render(
  <IntlProvider locale="en">
    <RefundPolicyNotice />
  </IntlProvider>,
);

describe('RefundPolicyNotice', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders nothing when there is no notice to show', async () => {
    getRefundPolicyNotice.mockResolvedValue({ show: false });
    renderNotice();

    await waitFor(() => expect(getRefundPolicyNotice).toHaveBeenCalled());
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders nothing when loading the notice fails', async () => {
    getRefundPolicyNotice.mockRejectedValue(new Error('boom'));
    renderNotice();

    await waitFor(() => expect(getRefundPolicyNotice).toHaveBeenCalled());
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('shows the body from the plugin messages, not the body sent by the API', async () => {
    getRefundPolicyNotice.mockResolvedValue(NOTICE);
    renderNotice();

    expect(await screen.findByText(
      'We are updating our refund policy. Starting with new purchases, automatic refunds on unenrollment will no '
      + 'longer apply.',
    )).toBeInTheDocument();
    expect(screen.getByText(/before continuing\./)).toHaveTextContent(
      'Please review the updated policy before continuing.',
    );
    expect(screen.queryByText('Refund rules are changing.')).not.toBeInTheDocument();
  });

  it('shows the popup in the learner\'s language', async () => {
    getAppConfig.mockReturnValue({ TERMS_OF_SERVICE_URL: 'https://example.com/terms' });
    getRefundPolicyNotice.mockResolvedValue(NOTICE);
    render(
      <IntlProvider
        locale="es-419"
        messages={{
          'refund.policy.notice.title': 'Actualizaciones de nuestra política de reembolso',
          'refund.policy.notice.body.review': 'Antes de continuar, revisa {policyLink}.',
          'refund.policy.notice.updated.policy.link.text': 'la política actualizada',
        }}
      >
        <RefundPolicyNotice />
      </IntlProvider>,
    );

    const link = await screen.findByRole('link', { name: 'la política actualizada' });
    expect(link).toHaveAttribute('href', 'https://example.com/terms#refund-policy');
    expect(screen.getByText(/Antes de continuar/)).toHaveTextContent('Antes de continuar, revisa la política actualizada.');
    expect(screen.getAllByText('Actualizaciones de nuestra política de reembolso').length).toBeGreaterThan(0);
  });

  describe('Terms of Service link', () => {
    it('links "the updated policy" to the Terms of Service in a new tab', async () => {
      getAppConfig.mockReturnValue({ TERMS_OF_SERVICE_URL: 'https://example.com/terms' });
      getRefundPolicyNotice.mockResolvedValue(NOTICE);
      renderNotice();

      const link = await screen.findByRole('link', { name: 'the updated policy' });
      expect(link).toHaveAttribute('href', 'https://example.com/terms#refund-policy');
      expect(link).toHaveAttribute('target', '_blank');
    });

    it('falls back to TOS_URL, the name the learner-home site config uses', async () => {
      getAppConfig.mockReturnValue({ TOS_URL: 'https://example.com/tos' });
      getRefundPolicyNotice.mockResolvedValue(NOTICE);
      renderNotice();

      const link = await screen.findByRole('link', { name: 'the updated policy' });
      expect(link).toHaveAttribute('href', 'https://example.com/tos#refund-policy');
    });

    it('prefers TERMS_OF_SERVICE_URL over TOS_URL', async () => {
      getAppConfig.mockReturnValue({
        TERMS_OF_SERVICE_URL: 'https://example.com/terms', TOS_URL: 'https://example.com/tos',
      });
      getRefundPolicyNotice.mockResolvedValue(NOTICE);
      renderNotice();

      const link = await screen.findByRole('link', { name: 'the updated policy' });
      expect(link).toHaveAttribute('href', 'https://example.com/terms#refund-policy');
    });

    it('uses REFUND_POLICY_URL as is, ahead of the Terms of Service URL', async () => {
      getAppConfig.mockReturnValue({
        REFUND_POLICY_URL: 'https://example.com/refunds#policy', TOS_URL: 'https://example.com/tos',
      });
      getRefundPolicyNotice.mockResolvedValue(NOTICE);
      renderNotice();

      const link = await screen.findByRole('link', { name: 'the updated policy' });
      expect(link).toHaveAttribute('href', 'https://example.com/refunds#policy');
    });

    it('replaces an anchor already on the Terms of Service URL', async () => {
      getAppConfig.mockReturnValue({ TOS_URL: 'https://example.com/tos#privacy' });
      getRefundPolicyNotice.mockResolvedValue(NOTICE);
      renderNotice();

      const link = await screen.findByRole('link', { name: 'the updated policy' });
      expect(link).toHaveAttribute('href', 'https://example.com/tos#refund-policy');
    });

    it('shows plain text when no URL is configured', async () => {
      getAppConfig.mockReturnValue({});
      getRefundPolicyNotice.mockResolvedValue(NOTICE);
      renderNotice();

      expect(await screen.findByText(/before continuing\./)).toHaveTextContent(
        'Please review the updated policy before continuing.',
      );
      expect(screen.queryByRole('link')).not.toBeInTheDocument();
    });
  });

  it('keeps Continue disabled until the checkbox is ticked', async () => {
    getRefundPolicyNotice.mockResolvedValue(NOTICE);
    renderNotice();

    expect(await screen.findByRole('dialog')).toBeInTheDocument();
    const button = screen.getByRole('button', { name: 'Continue' });
    expect(button).toBeDisabled();

    await userEvent.click(screen.getByRole('checkbox'));
    expect(button).toBeEnabled();
  });

  it('saves the acknowledgement and closes the popup', async () => {
    getRefundPolicyNotice.mockResolvedValue(NOTICE);
    acknowledgeRefundPolicyNotice.mockResolvedValue();
    renderNotice();

    await userEvent.click(await screen.findByRole('checkbox'));
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }));

    expect(acknowledgeRefundPolicyNotice).toHaveBeenCalledWith(7);
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('stays open and shows an error when saving fails', async () => {
    getRefundPolicyNotice.mockResolvedValue(NOTICE);
    acknowledgeRefundPolicyNotice.mockRejectedValue(new Error('boom'));
    renderNotice();

    await userEvent.click(await screen.findByRole('checkbox'));
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }));

    expect(await screen.findByText('We could not save your response. Please try again.')).toBeInTheDocument();
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });
});
