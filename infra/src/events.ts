/**
 * EventBridge domain-event bus (EP-05 CE-05-05, PRD §6.3).
 *
 * Domain events (prep ready, brief sent, invite sent, research complete) are
 * published here and fan out to the Home activity feed + audit log. Subscribers
 * are wired as those features land (S1+).
 */

export function createEventBus(): sst.aws.Bus {
  return new sst.aws.Bus('Events', {
    transform: {
      bus: (args: Record<string, unknown>) => {
        args.tags = { app: 'candidate-edge', stage: $app.stage };
      },
    },
  });
}
