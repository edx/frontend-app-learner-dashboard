import { dashboardRole } from '@src/constants';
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

  it('shows only on the learner dashboard', () => {
    expect(widget.condition.active).toEqual([dashboardRole]);
  });
});
