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
