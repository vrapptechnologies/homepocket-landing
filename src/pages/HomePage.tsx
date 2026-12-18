
import { Link } from 'react-router-dom';
import { useEffect } from 'react'

function HomePage() {

    // useEffect(() => {
    //     const handleTallyMessage = (event: MessageEvent) => {
    //         // Accept messages only from Tally
    //         if (event.origin !== 'https://tally.so') return

    //         if (typeof event.data !== 'string') return

    //         if (!event.data.includes('Tally.FormSubmitted')) return

    //         try {
    //             const message = JSON.parse(event.data)

    //             if (message.event !== 'Tally.FormSubmitted') return

    //             const payload = message.payload

    //             // Only track our HomePocket form
    //             if (payload?.formId !== 'aOBVeX') return

    //             if (typeof window.gtag === 'function') {
    //                 window.gtag('event', 'generate_lead', {
    //                     form_id: payload.formId,
    //                     form_name: payload.formName
    //                 })
    //             }

    //             console.log('HomePocket registration submitted!')
    //         } catch (error) {
    //             console.error('Unable to process Tally event', error)
    //         }
    //     }

    //     window.addEventListener('message', handleTallyMessage)

    //     return () => {
    //         window.removeEventListener('message', handleTallyMessage)
    //     }
    // }, []);


    useEffect(() => {
        const handleTallyMessage = (event: MessageEvent) => {
            if (event.origin !== 'https://tally.so') return

            let message = event.data

            if (typeof message === 'string') {
                try {
                    message = JSON.parse(message)
                } catch {
                    return
                }
            }

            if (
                message?.event === 'Tally.FormSubmitted' &&
                message?.payload?.formId === 'aOBVeX'
            ) {
                if (typeof window.gtag === 'function') {
                    window.gtag('event', 'generate_lead', {
                        form_id: 'aOBVeX',
                        form_name: 'HomePocket Early Access'
                    })

                    console.log('GA4 generate_lead event sent!')
                } else {
                    console.warn('Google Analytics gtag is not available')
                }
            }
        }

        window.addEventListener('message', handleTallyMessage)

        return () => {
            window.removeEventListener('message', handleTallyMessage)
        }
    }, [])


    useEffect(() => {
        const widgetScriptSrc = 'https://tally.so/widgets/embed.js'

        const load = () => {
            if (typeof window.Tally !== 'undefined') {
                window.Tally.loadEmbeds()
                return
            }

            document
                .querySelectorAll<HTMLIFrameElement>(
                    'iframe[data-tally-src]:not([src])'
                )
                .forEach((iframe) => {
                    iframe.src = iframe.dataset.tallySrc || ''
                })
        }

        if (typeof window.Tally !== 'undefined') {
            load()
            return
        }

        if (!document.querySelector(`script[src="${widgetScriptSrc}"]`)) {
            const script = document.createElement('script')
            script.src = widgetScriptSrc
            script.onload = load
            script.onerror = load
            document.body.appendChild(script)
        }
    }, []);


    return (
        <main>
            <nav className="navbar">
                <h2>🏡 HomePocket</h2>
                <a
                    className="cta"
                    href="#early-access"
                    onClick={() => {
                        if (window.gtag) {
                            window.gtag('event', 'early_access_click', {
                                event_category: 'engagement',
                                event_label: 'HomePocket signup CTA'
                            });
                        }
                    }}
                >
                    Join Early Access
                </a>
            </nav>

            <section className="hero">
                <span className="tag">YOUR HOME, ORGANISED</span>

                <h1>
                    Never lose a bill.
                    <br />
                    Never miss a warranty.
                </h1>

                <p>
                    Keep all your household products, purchase
                    receipts and warranty dates in one simple place.
                </p>

                <a
                    className="cta"
                    href="#early-access"
                    onClick={() => {
                        if (window.gtag) {
                            window.gtag('event', 'early_access_click', {
                                event_category: 'engagement',
                                event_label: 'HomePocket signup CTA'
                            });
                        }
                    }}
                >
                    Join Early Access
                </a>

                <div className="features">
                    <div>🧾 Save purchase receipts</div>
                    <div>🔔 Get warranty reminders</div>
                    <div>📦 Track household products</div>
                </div>
            </section>


            <section className="signup" id="early-access">
                <h2>Be among the first to try HomePocket</h2>

                <p>
                    Join our early-access community.
                    Tell us what would make managing your home easier.
                </p>

                <div className="form-container">

                    <iframe
                        data-tally-src="https://tally.so/embed/aOBVeX?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1&formEventsForwarding=1"
                        loading="lazy"
                        width="100%"
                        height="1252"
                        frameBorder={0}
                        marginHeight={0}
                        marginWidth={0}
                        title="HomePocket – Early Access"
                    />

                </div>
            </section>
            <footer className="footer">
                <p>© 2026 HomePocket. All rights reserved.</p>

                <nav>
                    <Link to="/about">About</Link>
                    <Link to="/privacy">Privacy Policy</Link>
                    <Link to="/contact">Contact Us</Link>
                </nav>
            </footer>
        </main>
    )
}

export default HomePage;