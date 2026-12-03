onBootstrap((e) => {
    try {
        // In v0.23+, you MUST use e.app instead of $app
        const settings = e.app.settings()
        
        // Turn off rate limits permanently
        settings.rateLimits.enabled = false
        settings.rateLimits.rules = []
        
        // Save the settings back to the database
        e.app.save(settings)
        console.log("✅ Rate limits permanently disabled via v0.23 hook.")
    } catch (err) {
        // This will catch any errors and print them without crashing the server
        console.log("❌ Hook error:", err)
    }
})
