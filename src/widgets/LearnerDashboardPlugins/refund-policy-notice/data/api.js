import { camelCaseObject, getAuthenticatedHttpClient, getSiteConfig } from '@openedx/frontend-base';

const getNoticesApiUrl = (path) => `${getSiteConfig().lmsBaseUrl.replace(/\/$/, '')}/notices/api/v1/${path}`;

/** Returns `{ show, noticeId, body, language }`; only `show` is present when there is nothing to show. */
export async function getRefundPolicyNotice() {
  const { data } = await getAuthenticatedHttpClient().get(getNoticesApiUrl('refund-policy'));
  return camelCaseObject(data);
}

export async function acknowledgeRefundPolicyNotice(noticeId) {
  await getAuthenticatedHttpClient().post(getNoticesApiUrl('acknowledge'), {
    notice_id: noticeId,
    acknowledgment_type: 'confirmed',
  });
}
