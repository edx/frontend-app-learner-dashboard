import { useCallback, useEffect, useState } from 'react';
import { logError } from '@openedx/frontend-base';

import { acknowledgeRefundPolicyNotice, getRefundPolicyNotice } from './api';

/**
 * Loads the refund policy notice and exposes `acknowledge`, which hides the notice once the
 * acknowledgement is saved. A failed load shows nothing (the popup must never block the page); a failed
 * acknowledgement keeps the notice open and sets `hasError`.
 */
const useRefundPolicyNotice = () => {
  const [notice, setNotice] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isCancelled = false;
    getRefundPolicyNotice()
      .then((data) => {
        if (!isCancelled && data.show) {
          setNotice(data);
        }
      })
      .catch((error) => logError(error));
    return () => {
      isCancelled = true;
    };
  }, []);

  const acknowledge = useCallback(async () => {
    setIsSaving(true);
    setHasError(false);
    try {
      await acknowledgeRefundPolicyNotice(notice.noticeId);
      setNotice(null);
    } catch (error) {
      logError(error);
      setHasError(true);
      setIsSaving(false);
    }
  }, [notice]);

  return {
    notice, isSaving, hasError, acknowledge,
  };
};

export default useRefundPolicyNotice;
