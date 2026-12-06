export const technicalNotes = [
  {
    id: 'android-phone-linux-server',
    title: 'I Turned My Old Android Phone Into a Linux Server',
    subtitle: 'From Termux and SSH to Tailscale and Cloudflare Tunnels',
    date: '06.12.2026',
    readTime: '6 min read',
    category: 'Linux & Networking',
    summary:
      'Instead of letting an unused smartphone sit in a drawer, I turned it into a small Linux-based server using Termux, SSH, Tailscale, Cloudflare Tunnels, and tmux—learning Linux, networking, and web hosting from first principles.',
    content: `What if I told you that you don't necessarily need an expensive server or cloud subscription to start learning server management?

Recently, I started experimenting with something interesting: turning an old Android phone into a small Linux-based server.

The idea was simple. Instead of letting an unused smartphone sit in a drawer, why not use it to host websites, run services, and understand how servers actually work?

This experiment turned into a practical learning experience involving Linux, networking, remote access, and web hosting.

### 1. Starting With Termux

My first step was installing Termux. Termux provides a Linux-like terminal environment on Android without requiring root access. It allowed me to install packages, execute commands, manage files, and run different services.

Some of the tools I experimented with included:

- \`pkg\`: Package management in Termux.
- \`ssh\`: Remote server access.
- \`tmux\`: Persistent terminal sessions.
- \`cloudflared\`: Creating Cloudflare Tunnels.

This was my introduction to managing a server through a command-line interface.

### 2. Connecting My Laptop to My Android Server Using SSH

The next challenge was accessing my phone's terminal directly from my Windows laptop. That's where SSH (Secure Shell) came in. SSH allows one device to securely connect to and control another device over a network.

I configured an SSH server on my Android phone and connected to it from my laptop. Instead of interacting with the phone directly, I could now execute commands remotely. This helped me understand:

- Client-server architecture.
- IP addresses.
- Network ports.
- Authentication.
- Remote command execution.

I also learned that SSH and hosting a website are two different things. SSH gives me remote administrative access, while a web server handles HTTP requests.

### 3. Hosting My First Website

Once the connection was working, I moved towards hosting websites. I created a website directory, transferred my HTML, CSS, and JavaScript files to the phone, and started a local HTTP server. My website became accessible through my local network.

Later, I also experimented with hosting a React application using Vite. I learned about:

- Localhost and LAN addresses.
- HTTP requests and responses.
- Ports such as 5173 and 8231.
- Binding a server to \`0.0.0.0\`.
- How a browser communicates with a web server.

### 4. Understanding Tailscale

Hosting a website on a local network was interesting, but I wanted to access my server even when my laptop and phone weren't connected to the same Wi-Fi network. That's when I explored Tailscale.

Tailscale creates a private network between connected devices using WireGuard-based networking, allowing devices to communicate through private Tailscale IP addresses. This introduced me to an important networking concept: a device doesn't necessarily need to be on the same physical network to communicate with another device.

### 5. Experimenting With Cloudflare Tunnel

Next, I explored Cloudflare Tunnel. Unlike Tailscale, which is primarily designed for private device connectivity, Cloudflare Tunnel can expose a locally running application through a public hostname without directly opening an inbound port on my router.

I installed \`cloudflared\` on my Android phone and experimented with creating a tunnel pointing towards my locally hosted website. This helped me understand the difference between:

- Local network access.
- Private network access.
- Public internet access.

It also introduced me to reverse tunnelling and how external traffic can reach services running on a local device.

### 6. Keeping Services Running With tmux

One practical problem I encountered was managing terminal sessions. What happens when I close my terminal session or disconnect from SSH?

I started exploring \`tmux\`, a terminal multiplexer that allows processes to continue running inside persistent terminal sessions even after detaching from them. I experimented with creating detached sessions and managing my website process separately, and also explored PM2 as another option for managing Node.js applications.

This taught me that running an application and managing it reliably are two different things.

### 7. What I Learned From This Experiment

This project wasn't just about hosting a website. It helped me connect several concepts that I had previously studied separately:

- Linux command-line fundamentals.
- SSH and remote server management.
- IP addressing and port management.
- HTTP and web server basics.
- Private networking with Tailscale.
- Public access through Cloudflare Tunnel.
- Process management using tmux.
- Hosting static websites and React applications.

Most importantly, I started understanding how different parts of web infrastructure work together.

### 8. What's Next?

This is still an experimental project, and there's a lot more I want to explore:

- Making services restart automatically.
- Exploring persistent hosting.
- Understanding reverse proxies.
- Learning more about DNS and HTTPS.
- Exploring Docker and containerization.
- Improving server security and monitoring.

I also want to understand how these concepts translate to production environments and professional cloud infrastructure.

### Final Thoughts

I started with an unused Android phone and a simple question: Can I use this device as a server? That question led me into Linux, networking, remote access, and self-hosting.

For me, the biggest takeaway was that learning technology becomes much more interesting when you stop just reading about concepts and start experimenting with them. Sometimes, the best way to understand how the internet works is to build a small part of it yourself.

**One old phone. A terminal. And a lot of things to learn.**`,
    tags: ['Linux', 'Termux', 'SSH', 'Tailscale', 'Cloudflare Tunnel', 'tmux'],
  },
];
