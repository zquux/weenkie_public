'use client';

import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import { billingService } from '@/services/billing.service';

export function useRedirectUser() {
	const {
		mutateAsync: redirectUser,
		isPending,
		error,
		data
	} = useMutation({
		mutationKey: ['redirect-user'],
		mutationFn: () => billingService.getStripeUrl(),
		onSuccess: result => {
			if (!result)
				return toast.error('An error occured during generating your link!');
			window.location.href = result;
		}
	});

	return { redirectUser, isPending, error, data };
}
