import { App, WidgetOperationTypes } from '@openedx/frontend-base';

import UpgradeButton from './upgrade-button/UpgradeButton';
import UclWrapper from './ucl-wrapper/index';
import ProgressiveProfilingEntry from './progressive-profiling-dashboard/ProgressiveProfilingModal';
import useNoticesRedirectData from './notices-redirect';
import EnterpriseDashboardModalWrapper from './dashboard-modal';
import UserDashboardMenu from './dashboard-menu';
import CourseBanner from './course-banner';
import CohesionWrapper from './cohesion-wrapper';
import HelpChatbot from './chatbot';
import UserCareerMenu from './career-menu';
import RefundPolicyNotice from './refund-policy-notice';
import { dashboardRole } from '../../constants';

const app: App = {
  appId: 'org.openedx.frontend.app.learnerDashboard.plugins',
  slots: [
    {
      // Blocking refund policy popup (home.edx.org shows it in header_notice_slot).
      slotId: 'org.openedx.frontend.slot.header.main.v1',
      id: 'org.openedx.frontend.widget.learnerDashboard.refundPolicyNotice.v1',
      op: WidgetOperationTypes.APPEND,
      component: RefundPolicyNotice,
      condition: {
        active: [dashboardRole],
      },
    },
    {
      slotId: 'org.openedx.frontend.slot.learnerDashboard.courseCardAction.v1',
      id: 'org.openedx.frontend.widget.learnerDashboard.upgradeButton.v1',
      op: WidgetOperationTypes.PREPEND,
      component: UpgradeButton,
    },
    {
      slotId: 'org.openedx.frontend.slot.learnerDashboard.courseCardAction.v1',
      id: 'org.openedx.frontend.widget.learnerDashboard.uclWrapper.v1',
      op: WidgetOperationTypes.PREPEND,
      component: UclWrapper,
    },
    {
      slotId: 'org.openedx.frontend.slot.learnerDashboard.courseCardAction.v1',
      id: 'org.openedx.frontend.widget.learnerDashboard.progressiveProfilingEntry.v1',
      op: WidgetOperationTypes.PREPEND,
      component: ProgressiveProfilingEntry,
    },
    {
      // Must match the slot DashboardModalSlot renders, or the modal never shows (CR-8446).
      slotId: 'org.openedx.frontend.slot.learnerDashboard.dashboardModal.v1',
      id: 'org.openedx.frontend.widget.learnerDashboard.enterpriseDashboardModal.v1',
      op: WidgetOperationTypes.PREPEND,
      component: EnterpriseDashboardModalWrapper,
    },
    {
      // "Switch dashboard: Personal / <enterprise>" at the top of the header's user dropdown, as on
      // home.edx.org. frontend-base (and the subscription dashboard's CustomAvatarMenu) render the
      // dropdown items in header.authenticatedMenu.v1 (CR-8446).
      slotId: 'org.openedx.frontend.slot.header.authenticatedMenu.v1',
      id: 'org.openedx.frontend.widget.learnerDashboard.userDashboardMenu.v1',
      op: WidgetOperationTypes.PREPEND,
      component: UserDashboardMenu,
      condition: {
        authenticated: true,
      },
    },
    {
      slotId: 'org.openedx.frontend.slot.learnerDashboard.courseBanner.v1',
      id: 'org.openedx.frontend.widget.learnerDashboard.courseBanner.v1',
      op: WidgetOperationTypes.PREPEND,
      component: CourseBanner,
    },
    {
      slotId: 'org.openedx.frontend.slot.learnerDashboard.cohesionWrapper.v1',
      id: 'org.openedx.frontend.widget.learnerDashboard.cohesionWrapper.v1',
      op: WidgetOperationTypes.PREPEND,
      component: CohesionWrapper,
    },
    {
      slotId: 'org.openedx.frontend.slot.learnerDashboard.chatbot.v1',
      id: 'org.openedx.frontend.widget.learnerDashboard.chatbot.v1',
      op: WidgetOperationTypes.PREPEND,
      component: HelpChatbot,
    },
    {
      slotId: 'org.openedx.frontend.slot.learnerDashboard.careerMenu.v1',
      id: 'org.openedx.frontend.widget.learnerDashboard.careerMenu.v1',
      op: WidgetOperationTypes.PREPEND,
      component: UserCareerMenu,
    },
    {
      slotId: 'org.openedx.frontend.slot.learnerDashboard.optimizelyExperiment.v1',
      id: 'org.openedx.frontend.widget.learnerDashboard.optimizelyExperiment.v1',
      op: WidgetOperationTypes.PREPEND,
      component: useNoticesRedirectData,
    },
  ],
};

export default app;
