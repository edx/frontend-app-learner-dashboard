import { defineMessages } from '@openedx/frontend-base';

const messages = defineMessages({
  title: {
    id: 'refund.policy.notice.title',
    defaultMessage: 'Updates to our refund policy',
    description: 'Title of the popup announcing the refund policy change.',
  },
  bodyIntro: {
    id: 'refund.policy.notice.body.intro',
    defaultMessage: 'We are updating our refund policy. Starting with new purchases, automatic refunds on unenrollment will no longer apply.',
    description: 'First paragraph of the refund policy popup, announcing the change. Legal-approved wording.',
  },
  bodyReview: {
    id: 'refund.policy.notice.body.review',
    defaultMessage: 'Please review {policyLink} before continuing.',
    description: 'Second paragraph of the refund policy popup. {policyLink} is replaced by a link to the Terms of Service whose text is "the updated policy" (translated separately); keep the placeholder as is.',
  },
  acknowledgeLabel: {
    id: 'refund.policy.notice.acknowledge.label',
    defaultMessage: 'I have read and understand the changes to the refund policy.',
    description: 'Label of the checkbox the learner must tick to close the refund policy popup.',
  },
  continueButton: {
    id: 'refund.policy.notice.continue.button',
    defaultMessage: 'Continue',
    description: 'Button that saves the acknowledgement and closes the refund policy popup.',
  },
  updatedPolicyLinkText: {
    id: 'refund.policy.notice.updated.policy.link.text',
    defaultMessage: 'the updated policy',
    description: 'Text of the link to the Terms of Service, inserted for {policyLink} in "Please review {policyLink} before continuing."',
  },
  error: {
    id: 'refund.policy.notice.error',
    defaultMessage: 'We could not save your response. Please try again.',
    description: 'Error shown when saving the acknowledgement of the refund policy popup failed.',
  },
});

export default messages;
