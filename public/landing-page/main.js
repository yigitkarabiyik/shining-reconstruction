document.addEventListener('DOMContentLoaded', () => {
    // ── Form Submission Logic ──
    const form = document.getElementById('zohoForm');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = form.querySelector('.btn-submit');
            const originalText = submitBtn.innerText;
            submitBtn.disabled = true;
            submitBtn.innerText = 'Gönderiliyor...';

            const formData = {
                firstName: document.getElementById('firstName').value,
                lastName: document.getElementById('lastName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                productContext: document.getElementById('dateChoice').value,
                source: 'Landing Page'
            };

            try {
                const response = await fetch('/api/leads', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });

                if (response.ok) {
                    form.innerHTML = `
                        <div style="text-align:center; padding: 40px 0;">
                            <div style="width: 80px; height: 80px; background: #ecfdf5; color: #10b981; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px;">
                                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                            </div>
                            <h3 style="font-size: 24px; font-weight: 900; color: #0f172a; margin-bottom: 10px;">Talebiniz Alındı!</h3>
                            <p style="color: #64748b; font-weight: 500;">En kısa sürede sizinle iletişime geçeceğiz.</p>
                        </div>
                    `;
                } else {
                    let errorMsg = 'Bir hata oluştu.';
                    try {
                        const data = await response.json();
                        errorMsg = data.message || data.error || errorMsg;
                    } catch(e) {}
                    alert(errorMsg);
                    submitBtn.disabled = false;
                    submitBtn.innerText = originalText;
                }
            } catch (err) {
                alert('Bağlantı hatası.');
                submitBtn.disabled = false;
                submitBtn.innerText = originalText;
            }
        });
    }

    // ── Accordion (Program İçeriği) Logic ──
    const accordionHeaders = document.querySelectorAll('.acc-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isActive = item.classList.contains('active');
            
            // Close all other items (Optional: if you want only one open at a time)
            document.querySelectorAll('.acc-item').forEach(otherItem => {
                otherItem.classList.remove('active');
            });
            
            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // ── Nav Scroll Effect ──
    const nav = document.getElementById('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
});
