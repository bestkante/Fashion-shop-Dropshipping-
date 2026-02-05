
/**
 * BACKEND & AUTOMATION BRIDGE
 * 
 * This service handles communication with your Backend (Supabase/Node)
 * AND your n8n Workflows.
 */

export const triggerN8nWorkflow = async (webhookUrl: string, payload: any) => {
  if (!webhookUrl) return { success: false, message: "No n8n URL configured." };

  console.log(`[n8n TRIGGER] Sending data to ${webhookUrl}`, payload);
  
  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source: 'VOGUE_AI_FRONTEND',
        timestamp: new Date().toISOString(),
        data: payload
      })
    });
    
    // Some n8n webhooks might just return 200 OK without a body
    if (response.ok) {
      return { success: true, status: response.status };
    }
    return { success: false, status: response.status };
  } catch (error) {
    console.error("n8n automation failed:", error);
    return { success: false, error };
  }
};

export const apiCall = async (endpoint: string, method: 'GET' | 'POST', data?: any) => {
  console.log(`[BACKEND CALL] ${method} to ${endpoint}`, data);
  // Simulated backend response
  return { success: true, message: "Demo: Backend reached successfully." };
};

export const createOrderOnServer = async (orderData: any, n8nUrl?: string) => {
  // If n8n is configured, we trigger the workflow
  if (n8nUrl) {
    await triggerN8nWorkflow(n8nUrl, orderData);
  }
  return await apiCall('/api/orders', 'POST', orderData);
};
