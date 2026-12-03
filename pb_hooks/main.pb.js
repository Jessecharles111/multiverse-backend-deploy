onBootstrap((e) => {
    // 1. You MUST call e.next() in v0.23 to continue the startup chain
    e.next()

    try {
        // 2. In v0.23+, you use e.app to access the application
        const settings = e.app.settings()
        
        // 3. Turn off rate limits permanently
        settings.rateLimits.enabled = false
        settings.rateLimits.rules = []
        
        // 4. Save the settings back to the database
        e.app.save(settings)
        console.log("✅ Rate limits permanently disabled via v0.23 hook.")
    } catch (err) {
        console.log("❌ Hook error:", err)
    }
})
