import { useIntl } from '@openedx/frontend-base';
import { Hyperlink } from '@openedx/paragon';

import { baseAppUrl } from '@src/data/services/lms/urls';

import messages from './messages';

export const contactUsPath = '/support/contact_us';

export const ContactUsLink = () => {
  const { formatMessage } = useIntl();
  return (
    <Hyperlink isInline target="_blank" destination={baseAppUrl(contactUsPath)}>
      {formatMessage(messages.contactUsHere)}
    </Hyperlink>
  );
};

export default ContactUsLink;
