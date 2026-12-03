onBootstrap((e) => {
    try {
        // v0.23+ uses onBootstrap instead of onAfterBootstrap
        const settings = $app.settings()
        
        // Turn off rate limits permanently
        settings.rateLimits.enabled = false
        settings.rateLimits.rules = []
        
        // Save the settings back to the database
        $app.save(settings)
        console.log("✅ Rate limits permanently disabled via v0.23 hook.")
    } catch (err) {
        console.log("❌ Hook error:", err)
    }
})
