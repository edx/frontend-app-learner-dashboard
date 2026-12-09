import React from 'react';
import PropTypes from 'prop-types';
import { useCourseData } from '@src/hooks';
import { useInitializeLearnerHome } from '@src/data/hooks';
import { appId } from '@src/constants';
import ContactUsLink from '@src/components/ContactUsLink';

import { getAppConfig, useIntl } from '@openedx/frontend-base';
import {
  ActionRow,
  Button,
  Hyperlink,
  MailtoLink,
} from '@openedx/paragon';

import messages from './messages';

export const RefundNotice = ({ billingEmail = null }) => {
  const { formatMessage } = useIntl();
  const refundPolicyUrl = getAppConfig(appId)?.REFUND_POLICY_URL;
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
RefundNotice.propTypes = {
  billingEmail: PropTypes.string,
};

export const ConfirmPane = ({
  cardId,
  handleClose,
  handleConfirm,
}) => {
  const { formatMessage } = useIntl();
  const courseData = useCourseData(cardId);
  const { data: learnerHomeData } = useInitializeLearnerHome();
  // True once the refund policy change is on: unenrolling no longer refunds any order automatically.
  const { refundPolicyChangeEnabled, billingEmail } = learnerHomeData?.platformSettings || {};
  const courseName = courseData?.course?.courseName || '';
  const courseTitle = <span className="font-italic">“{courseName}”</span>;
  return (
    <>
      <h4>{formatMessage(messages.confirmHeader)}</h4>
      <p className="py-2">{formatMessage(messages.confirmText, { courseTitle })}</p>
      {refundPolicyChangeEnabled && <RefundNotice billingEmail={billingEmail} />}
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
