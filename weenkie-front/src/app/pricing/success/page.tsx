'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function SuccessPage() {
	const router = useRouter();

	useEffect(() => {
		(async () => {
			try {
				const res = await fetch(
					`http://localhost:4200/api/auth/login/access-token`,
					{
						method: 'POST',
						credentials: 'include'
					}
				);
				if (!res.ok) {
					console.error('Refresh failed:', res.status);
					// optional: show message or fallback
				}
			} catch (e) {
				console.error('Refresh error:', e);
			}
			router.replace('/i/interviews');
		})();
	}, [router]);

	return <p>Finalizing your purchase…</p>;
}
