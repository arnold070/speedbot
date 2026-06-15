import { Client, WebhookClient, MessageEmbed } from 'discord.js-selfbot-v13';
import chalk from 'chalk';
import fs from 'fs';
import yaml from 'js-yaml';

let config;
try {
    config = yaml.load(fs.readFileSync('./config.yml', 'utf8'));
    console.log(chalk.green('Config loaded successfully'));
} catch (e) {
    console.log(chalk.red('Error loading config.yml:', e.message));
    process.exit(1);
}

process.on('unhandledRejection', (reason, promise) => {
    console.log(chalk.yellow('Unhandled Rejection at:', promise, 'reason:', reason));
});

process.on('uncaughtException', (err) => {
    console.log(chalk.red('Uncaught Exception:', err));
});

process.on('SIGINT', () => {
    console.log(chalk.blue('Shutting down...'));
    client.destroy();
    process.exit(0);
});

const client = new Client();

client.on('ready', () => {
    console.log(chalk.green(`Logged in as ${client.user.tag}`));
    console.log(chalk.blue(`Monitoring ${client.guilds.cache.size} guilds for member joins`));
});

client.on('guildMemberAdd', async (member) => {
    console.log(chalk.cyan(`Member joined: ${member.user.tag} in ${member.guild.name}`));

    if (config.webhook) {
        try {
            const webhook = new WebhookClient({ url: config.webhook });
            const embed = new MessageEmbed()
                .setTitle('Member Joined')
                .setDescription(`**User:** ${member.user.tag} (${member.user.id}) <@${member.user.id}>\n**Guild:** ${member.guild.name} (${member.guild.id})\n**Joined At:** ${member.joinedAt}`)
                .setThumbnail(member.user.displayAvatarURL({ dynamic: true, size: 256 }))
                .setColor('GREEN')
                .setTimestamp();
            await webhook.send({ embeds: [embed] });
            console.log(chalk.green('Sent to webhook'));
        } catch (e) {
            console.log(chalk.red('Error sending to webhook:', e.message));
        }
    }

    if (config.channel_id) {
        try {
            const channel = client.channels.cache.get(config.channel_id);
            if (channel) {
                const message = `Member joined: ${member.user.tag} (${member.user.id}) in ${member.guild.name} (${member.guild.id}) at ${member.joinedAt}`;
                await channel.send(message);
                console.log(chalk.green('Sent to channel'));
            } else {
                console.log(chalk.yellow('Channel not found:', config.channel_id));
            }
        } catch (e) {
            console.log(chalk.red('Error sending to channel:', e.message));
        }
    }
});

if (!config.token) {
    console.log(chalk.red('Token not found in config.yml'));
    process.exit(1);
}

client.login(config.token).catch(err => {
    console.log(chalk.red('Login failed:', err.message));
    process.exit(1);
});

/**
 * Made with love by faiz4sure ❤️
 * https://github.com/faiz4sure
 */