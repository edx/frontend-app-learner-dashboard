import { getAuthenticatedHttpClient } from '@openedx/frontend-base';

import { acknowledgeRefundPolicyNotice, getRefundPolicyNotice } from './api';

jest.mock('@openedx/frontend-base', () => ({
  ...jest.requireActual('@openedx/frontend-base'),
  getSiteConfig: jest.fn(() => ({ lmsBaseUrl: 'http://lms.test/' })),
  getAuthenticatedHttpClient: jest.fn(),
}));

describe('refund policy notice api', () => {
  const get = jest.fn();
  const post = jest.fn();
  beforeEach(() => {
    jest.clearAllMocks();
    getAuthenticatedHttpClient.mockReturnValue({ get, post });
  });

  it('loads the notice from the LMS notices API and camel-cases it', async () => {
    get.mockResolvedValue({ data: { show: true, notice_id: 7 } });
    await expect(getRefundPolicyNotice()).resolves.toEqual({ show: true, noticeId: 7 });
    expect(get).toHaveBeenCalledWith('http://lms.test/notices/api/v1/refund-policy');
  });

  it('posts a confirmed acknowledgement for the notice', async () => {
    post.mockResolvedValue({});
    await acknowledgeRefundPolicyNotice(7);
    expect(post).toHaveBeenCalledWith('http://lms.test/notices/api/v1/acknowledge', {
      notice_id: 7,
      acknowledgment_type: 'confirmed',
    });
  });
});
