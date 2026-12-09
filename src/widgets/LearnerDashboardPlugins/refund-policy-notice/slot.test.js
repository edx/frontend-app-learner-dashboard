import { dashboardRole, subscriptionDashboardRole } from '@src/constants';
import pluginsApp from '../app';
import RefundPolicyNotice from '.';

jest.mock('.', () => () => null);

describe('refund policy notice widget registration', () => {
  const widget = pluginsApp.slots.find(
    (slot) => slot.id === 'org.openedx.frontend.widget.learnerDashboard.refundPolicyNotice.v1',
  );

  it('renders the notice in the header', () => {
    expect(widget.slotId).toEqual('org.openedx.frontend.slot.header.main.v1');
    expect(widget.component).toBe(RefundPolicyNotice);
  });

  it('shows on the legacy and the subscription dashboards', () => {
    expect(widget.condition.active).toEqual([dashboardRole, subscriptionDashboardRole]);
    expect(subscriptionDashboardRole).toEqual('org.edx.frontend.subs.role.dashboard');
  });
});
