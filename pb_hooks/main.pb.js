onAfterBootstrap((e) => {
    try {
        const settings = $app.settings()
        settings.rateLimits.enabled = false
        settings.rateLimits.rules = []
        $app.save(settings)
        console.log("✅ Rate limits permanently disabled via v0.23 hook.")
    } catch (err) {
        console.log("❌ Hook error:", err)
    }
})
