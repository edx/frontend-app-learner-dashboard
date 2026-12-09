import { useState } from 'react';
import { getAppConfig, useIntl } from '@openedx/frontend-base';
import {
  ActionRow, Alert, Button, Form, Hyperlink, ModalDialog,
} from '@openedx/paragon';

import { appId } from '@src/constants';
import useRefundPolicyNotice from './data/hooks';
import messages from './messages';

/**
 * Blocking popup announcing the refund policy change. It closes only after the learner ticks the
 * checkbox and the acknowledgement is saved. Ported from @edx/refund-policy-notice-plugin
 * (edx/frontend-plugins), which home.edx.org renders in header_notice_slot.
 */
const RefundPolicyNotice = () => {
  const { formatMessage } = useIntl();
  const [isChecked, setIsChecked] = useState(false);
  const {
    notice, isSaving, hasError, acknowledge,
  } = useRefundPolicyNotice();
  // The learner-home site config names the Terms of Service URL TOS_URL; home.edx.org used TERMS_OF_SERVICE_URL.
  const appConfig = getAppConfig(appId) || {};
  const termsOfServiceUrl = appConfig.TERMS_OF_SERVICE_URL || appConfig.TOS_URL;

  if (!notice) {
    return null;
  }

  // The body is translated here, not taken from the notice's admin content, so the whole popup follows the
  // learner's language. "the updated policy" links to the Terms of Service (new tab) so the learner can review it
  // before acknowledging; without a configured URL it stays plain text.
  const linkText = formatMessage(messages.updatedPolicyLinkText);
  const policyLink = termsOfServiceUrl ? (
    <Hyperlink destination={termsOfServiceUrl} target="_blank" showLaunchIcon={false}>{linkText}</Hyperlink>
  ) : linkText;

  return (
    <ModalDialog
      title={formatMessage(messages.title)}
      isOpen
      onClose={() => {}}
      hasCloseButton={false}
      isBlocking
      size="md"
      isFullscreenOnMobile
    >
      <ModalDialog.Header>
        <ModalDialog.Title>{formatMessage(messages.title)}</ModalDialog.Title>
      </ModalDialog.Header>
      <ModalDialog.Body>
        <p>{formatMessage(messages.bodyIntro)}</p>
        <p>{formatMessage(messages.bodyReview, { policyLink })}</p>
        {hasError && <Alert variant="danger">{formatMessage(messages.error)}</Alert>}
        <Form.Checkbox checked={isChecked} onChange={(event) => setIsChecked(event.target.checked)}>
          {formatMessage(messages.acknowledgeLabel)}
        </Form.Checkbox>
      </ModalDialog.Body>
      <ModalDialog.Footer>
        <ActionRow>
          <Button variant="primary" disabled={!isChecked || isSaving} onClick={acknowledge}>
            {formatMessage(messages.continueButton)}
          </Button>
        </ActionRow>
      </ModalDialog.Footer>
    </ModalDialog>
  );
};

export default RefundPolicyNotice;
