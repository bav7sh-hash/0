/* ========================================
   KITCHEN DASHBOARD - MAIN SCRIPT
   ======================================== */

// State
let orders = [];
let currentStatusFilter = 'all';
let unsubscribe = null;

// DOM Elements
const ordersGrid = document.getElementById('ordersGrid');
const noOrders = document.getElementById('noOrders');
const pendingCount = document.getElementById('pendingCount');
const preparingCount = document.getElementById('preparingCount');
const readyCount = document.getElementById('readyCount');
const allCount = document.getElementById('allCount');
const kitchenTime = document.getElementById('kitchenTime');

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', async () => {
    // Load initial orders
    await loadOrders();
    
    // Setup real-time listener
    setupRealtimeListener();
    
    // Setup event listeners
    setupEventListeners();
    
    // Start clock
    startClock();
    
    // Refresh orders every 30 seconds
    setInterval(loadOrders, 30000);
});

// ========================================
// DATA LOADING
// ========================================

async function loadOrders() {
    try {
        orders = await window.SupabaseDB.fetchOrders({ 
            status: currentStatusFilter === 'all' ? undefined : currentStatusFilter 
        });
        
        // Filter out completed orders for kitchen view
        orders = orders.filter(o => o.status !== 'completed');
        
        renderOrders();
        updateStats();
    } catch (error) {
        console.error('Failed to load orders:', error);
    }
}

function setupRealtimeListener() {
    unsubscribe = window.SupabaseDB.listenForOrders((payload) => {
        // Play notification sound for new orders
        if (payload.eventType === 'INSERT' && payload.new.status === 'pending') {
            playNotificationSound();
        }
        
        // Reload orders
        loadOrders();
    });
}

// ========================================
// RENDERING
// ========================================

function renderOrders() {
    let filteredOrders = [...orders];
    
    if (currentStatusFilter !== 'all') {
        filteredOrders = filteredOrders.filter(o => o.status === currentStatusFilter);
    }
    
    if (filteredOrders.length === 0) {
        ordersGrid.innerHTML = '';
        noOrders.classList.add('active');
        return;
    }
    
    noOrders.classList.remove('active');
    
    ordersGrid.innerHTML = filteredOrders.map(order => {
        const orderTime = new Date(order.created_at);
        const timeAgo = getTimeAgo(orderTime);
        
        return `
            <div class="order-card ${order.status}" data-id="${order.id}">
                <div class="order-card-header">
                    <div class="order-table">
                        <span class="order-table-number">${order.table_number}</span>
                        <span class="order-table-label">Table</span>
                    </div>
                    <div class="order-time">
                        <span class="order-time-value">${orderTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        <span class="order-time-ago">${timeAgo}</span>
                    </div>
                </div>
                <div class="order-card-items">
                    ${order.items.map(item => `
                        <div class="order-item">
                            <span class="order-item-name">${item.name}</span>
                            <span class="order-item-qty">x${item.quantity}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="order-card-actions">
                    ${getActionButtons(order)}
                </div>
            </div>
        `;
    }).join('');
}

function getActionButtons(order) {
    switch (order.status) {
        case 'pending':
            return `
                <button class="order-action-btn btn-preparing" onclick="updateStatus(${order.id}, 'preparing')">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                    </svg>
                    Start Preparing
                </button>
            `;
        case 'preparing':
            return `
                <button class="order-action-btn btn-ready" onclick="updateStatus(${order.id}, 'ready')">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                        <polyline points="22 4 12 14.01 9 11.01"/>
                    </svg>
                    Mark Ready
                </button>
            `;
        case 'ready':
            return `
                <button class="order-action-btn btn-complete" onclick="completeOrder(${order.id})">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    Complete Order
                </button>
            `;
        default:
            return '';
    }
}

function updateStats() {
    const pending = orders.filter(o => o.status === 'pending').length;
    const preparing = orders.filter(o => o.status === 'preparing').length;
    const ready = orders.filter(o => o.status === 'ready').length;
    
    pendingCount.textContent = pending;
    preparingCount.textContent = preparing;
    readyCount.textContent = ready;
    allCount.textContent = orders.length;
    
    // Update pending count with animation if increased
    if (pending > 0) {
        pendingCount.style.animation = 'none';
        pendingCount.offsetHeight; // Trigger reflow
        pendingCount.style.animation = 'pulse 1s ease';
    }
}

// ========================================
// ORDER ACTIONS
// ========================================

async function updateStatus(orderId, newStatus) {
    const card = document.querySelector(`.order-card[data-id="${orderId}"]`);
    if (card) {
        card.style.opacity = '0.5';
        card.style.pointerEvents = 'none';
    }
    
    try {
        await window.SupabaseDB.updateOrderStatus(orderId, newStatus);
        await loadOrders();
    } catch (error) {
        console.error('Failed to update order status:', error);
        if (card) {
            card.style.opacity = '1';
            card.style.pointerEvents = '';
        }
    }
}

async function completeOrder(orderId) {
    const card = document.querySelector(`.order-card[data-id="${orderId}"]`);
    if (card) {
        card.style.transform = 'scale(0.9)';
        card.style.opacity = '0';
    }
    
    try {
        await window.SupabaseDB.updateOrderStatus(orderId, 'completed');
        
        setTimeout(async () => {
            await loadOrders();
        }, 300);
    } catch (error) {
        console.error('Failed to complete order:', error);
        if (card) {
            card.style.transform = '';
            card.style.opacity = '1';
        }
    }
}

// ========================================
// EVENT LISTENERS
// ========================================

function setupEventListeners() {
    // Tab filters
    document.querySelectorAll('.kitchen-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.kitchen-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentStatusFilter = tab.dataset.status;
            renderOrders();
        });
    });
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

function startClock() {
    function updateClock() {
        const now = new Date();
        kitchenTime.textContent = now.toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit' 
        });
    }
    
    updateClock();
    setInterval(updateClock, 1000);
}

function getTimeAgo(date) {
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    
    return date.toLocaleDateString();
}

function playNotificationSound() {
    try {
        const audio = document.getElementById('notificationSound');
        if (audio) {
            audio.currentTime = 0;
            audio.play().catch(() => {});
        }
        
        // Visual notification
        document.body.style.animation = 'flash 0.5s ease';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 500);
    } catch (e) {
        // Ignore audio errors
    }
}

// Add flash animation
const style = document.createElement('style');
style.textContent = `
    @keyframes flash {
        0%, 100% { background-color: #0d0d0d; }
        50% { background-color: #1a2a1a; }
    }
`;
document.head.appendChild(style);

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (unsubscribe) {
        unsubscribe();
    }
});
