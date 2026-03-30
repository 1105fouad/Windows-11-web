'use client';

import { useCallback, useEffect, useState } from 'react';
import {
	Button,
	Center,
	chakra,
	Spinner,
	Text,
} from '@chakra-ui/react';

const spotifyEmbedUrl =
	'https://open.spotify.com/embed/playlist/37i9dQZF1DWZeKCadgRdKQ?utm_source=generator&theme=0';
const spotifyAppUrl =
	'https://open.spotify.com/playlist/37i9dQZF1DWZeKCadgRdKQ';
const embedLoadTimeoutMs = 6000;

export function Spotify() {
	const [embedStatus, setEmbedStatus] = useState<
		'loading' | 'loaded' | 'failed'
	>('loading');

	const handleEmbedLoad = useCallback(() => {
		setEmbedStatus('loaded');
	}, []);

	useEffect(() => {
		const timeoutId = window.setTimeout(() => {
			setEmbedStatus((currentStatus) =>
				currentStatus === 'loading' ? 'failed' : currentStatus
			);
		}, embedLoadTimeoutMs);

		return () => {
			window.clearTimeout(timeoutId);
		};
	}, []);

	if (embedStatus === 'failed') {
		return (
			<Center flexDirection="column" gap={3} h="full" p={4}>
				<Text textAlign="center">
					Spotify embed is blocked in this app window.
				</Text>
				<Button
					as="a"
					href={spotifyAppUrl}
					rel="noopener noreferrer"
					target="_blank"
				>
					Open on official Spotify
				</Button>
			</Center>
		);
	}

	return (
		<Center h="full" position="relative" w="full">
			{embedStatus === 'loading' ? (
				<Center flexDirection="column" gap={3} position="absolute">
					<Spinner />
					<Text fontSize="sm">Loading Spotify…</Text>
				</Center>
			) : null}
			<chakra.iframe
				allowFullScreen
				allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
				border="none"
				height="100%"
				src={spotifyEmbedUrl}
				title="Spotify"
				visibility={embedStatus === 'loaded' ? 'visible' : 'hidden'}
				width="100%"
				onLoad={handleEmbedLoad}
			/>
		</Center>
	);
}
