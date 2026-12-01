for (const button of document.querySelectorAll("[data-copy]")) {
	const commands = document.getElementById(button.dataset.copy);
	const status =
		button.closest(".quickstart")?.querySelector(".copy-status") ??
		button.nextElementSibling;

	button.addEventListener("click", async () => {
		try {
			await navigator.clipboard.writeText(commands.textContent.trim());
			status.textContent = "Copied. Paste the commands in your terminal.";
		} catch {
			status.textContent =
				"Select and copy the commands above, then paste them in your terminal.";
		}
	});
}

function openLinkedFeature() {
	const anchor = document.getElementById(location.hash.slice(1));
	const reference = anchor?.closest(".feature-reference");
	if (reference && !reference.open) reference.open = true;
}

openLinkedFeature();
window.addEventListener("hashchange", openLinkedFeature);

const demo = document.querySelector(".demo");
if (demo) {
	const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
	const observer = new IntersectionObserver(
		([entry]) => {
			if (!entry.isIntersecting) return;
			observer.disconnect();
			if (!reducedMotion.matches && demo.paused && demo.currentTime === 0) {
				// Native controls stay available if the browser declines autoplay.
				demo.play().catch(() => {});
			}
		},
		{ threshold: 0.5 },
	);
	observer.observe(demo);
}
