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
import { dashboardRole, subscriptionDashboardRole } from '../../constants';

const app: App = {
  appId: 'org.openedx.frontend.app.learnerDashboard.plugins',
  slots: [
    {
      // Blocking refund policy popup (home.edx.org shows it in header_notice_slot). Subscribers are redirected
      // from this dashboard to the subscription dashboard before it renders, so show it there too.
      slotId: 'org.openedx.frontend.slot.header.main.v1',
      id: 'org.openedx.frontend.widget.learnerDashboard.refundPolicyNotice.v1',
      op: WidgetOperationTypes.APPEND,
      component: RefundPolicyNotice,
      condition: {
        active: [dashboardRole, subscriptionDashboardRole],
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
      slotId: 'org.openedx.frontend.slot.learnerDashboard.enterpriseDashboardModal.v1',
      id: 'org.openedx.frontend.widget.learnerDashboard.enterpriseDashboardModal.v1',
      op: WidgetOperationTypes.PREPEND,
      component: EnterpriseDashboardModalWrapper,
    },
    {
      slotId: 'org.openedx.frontend.slot.learnerDashboard.userDashboardMenu.v1',
      id: 'org.openedx.frontend.widget.learnerDashboard.userDashboardMenu.v1',
      op: WidgetOperationTypes.PREPEND,
      component: UserDashboardMenu,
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
