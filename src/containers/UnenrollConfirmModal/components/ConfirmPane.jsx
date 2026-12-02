import React from 'react';
import PropTypes from 'prop-types';
import { reduxHooks } from 'hooks';

import { getConfig } from '@edx/frontend-platform';
import { useIntl } from '@edx/frontend-platform/i18n';
import {
  ActionRow,
  Button,
  Hyperlink,
  MailtoLink,
} from '@openedx/paragon';

import ContactUsLink from 'components/ContactUsLink';

import messages from './messages';

export const RefundNotice = () => {
  const { formatMessage } = useIntl();
  const { billingEmail } = reduxHooks.usePlatformSettingsData();
  const refundPolicyUrl = getConfig().REFUND_POLICY_URL;
  const refundPolicyText = formatMessage(messages.refundPolicy);
  const values = {
    contactUsLink: <ContactUsLink />,
    refundPolicyLink: refundPolicyUrl
      ? <Hyperlink isInline target="_blank" destination={refundPolicyUrl}>{refundPolicyText}</Hyperlink>
      : refundPolicyText,
  };
  return (
    <p className="pb-2" data-testid="refund-policy-notice">
      {billingEmail
        ? formatMessage(messages.refundNotice, {
          ...values,
          billingEmail: <MailtoLink to={billingEmail}>{billingEmail}</MailtoLink>,
        })
        : formatMessage(messages.refundNoticeNoEmail, values)}
    </p>
  );
};

export const ConfirmPane = ({
  cardId,
  handleClose,
  handleConfirm,
}) => {
  const { formatMessage } = useIntl();
  const { courseName } = reduxHooks.useCardCourseData(cardId);
  // True once the refund policy change is on: unenrolling no longer refunds any order automatically.
  const { refundPolicyChangeEnabled } = reduxHooks.usePlatformSettingsData();
  const courseTitle = <span className="font-italic">“{courseName}”</span>;
  return (
    <>
      <h4>{formatMessage(messages.confirmHeader)}</h4>
      <p className="py-2">{formatMessage(messages.confirmText, { courseTitle })}</p>
      {refundPolicyChangeEnabled && <RefundNotice />}
      <ActionRow>
        <Button variant="tertiary" onClick={handleClose}>
          {formatMessage(messages.confirmCancel)}
        </Button>
        <Button onClick={handleConfirm}>
          {formatMessage(messages.confirmUnenroll)}
        </Button>
      </ActionRow>
    </>
  );
};
ConfirmPane.propTypes = {
  handleClose: PropTypes.func.isRequired,
  handleConfirm: PropTypes.func.isRequired,
  cardId: PropTypes.string.isRequired,
};

export default ConfirmPane;
