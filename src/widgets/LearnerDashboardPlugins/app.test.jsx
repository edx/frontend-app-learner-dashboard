import React from 'react';
import { render } from '@testing-library/react';

import DashboardModalSlot from '../../slots/DashboardModalSlot';
import EnterpriseDashboardModalWrapper from './dashboard-modal';
import UserDashboardMenu from './dashboard-menu';
import app from './app';

jest.mock('@openedx/frontend-base', () => ({
  ...jest.requireActual('@openedx/frontend-base'),
  // eslint-disable-next-line react/prop-types
  Slot: ({ id }) => <div data-testid="slot" data-slot-id={id} />,
}));

// frontend-base's header renders the user dropdown items in this slot (shell/header/AuthenticatedMenu.tsx).
const HEADER_AUTHENTICATED_MENU_SLOT = 'org.openedx.frontend.slot.header.authenticatedMenu.v1';

const widgetFor = (component) => app.slots.find((op) => op.component === component);

const renderedSlotId = (SlotComponent) => {
  const { getByTestId } = render(<SlotComponent />);
  return getByTestId('slot').getAttribute('data-slot-id');
};

describe('learnerDashboardPlugins enterprise widgets (CR-8446)', () => {
  it('registers the enterprise dashboard modal in the slot the Dashboard renders', () => {
    expect(widgetFor(EnterpriseDashboardModalWrapper).slotId)
      .toEqual(renderedSlotId(DashboardModalSlot));
  });

  it('registers the personal/enterprise dashboard switcher in the header user menu', () => {
    expect(widgetFor(UserDashboardMenu).slotId).toEqual(HEADER_AUTHENTICATED_MENU_SLOT);
  });
});
