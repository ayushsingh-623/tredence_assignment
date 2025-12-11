import { http, HttpResponse } from 'msw';

export const handlers = [
  // Mock endpoint for fetching automations
  http.get('/automations', () => {
    return HttpResponse.json([
      { id: 'send_email', label: 'Send Email', params: ['recipient', 'subject', 'body'] },
      { id: 'create_task', label: 'Create Task', params: ['assignee', 'title', 'description'] },
      { id: 'update_status', label: 'Update Status', params: ['newStatus', 'comment'] },
      { id: 'notify_user', label: 'Notify User', params: ['userId', 'message'] },
    ]);
  }),

  // Mock endpoint for workflow simulation
  http.post('/simulate', async ({ request }) => {
    const payload = await request.json();
    // Return a generic success simulation result
    return HttpResponse.json({
      success: true,
      errors: [],
      logs: [
        { timestamp: new Date().toISOString(), nodeType: 'start', action: 'Workflow initiated', status: 'completed' },
        { timestamp: new Date().toISOString(), nodeType: 'task', action: 'Task executed', status: 'completed' },
        { timestamp: new Date().toISOString(), nodeType: 'end', action: 'Workflow completed', status: 'completed' },
      ],
      payloadReceived: payload || null,
    });
  }),
];
