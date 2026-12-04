interface SubscriptionLoaderData {
  can_subscribe?: boolean,
  subscriptionEnabled?: boolean,
  userSubscription?: {
    isSubscriber?: boolean,
    everPaid?: boolean,
    returning_subscriber?: boolean,
    canEnroll?: boolean,
    status?: string,
    planName?: string,
    subscriptionEndDate?: string,
  } | null,
}

let commonProps: SubscriptionLoaderData = {};

export const setCommonTrackingProps = (props: SubscriptionLoaderData) => {
  commonProps = { ...props };
};

export const getCommonTrackingProps = (): SubscriptionLoaderData => commonProps;
