const {
    ContainerBuilder,
    TextDisplayBuilder,
    SeparatorBuilder,
    SeparatorSpacingSize,
    MessageFlags,
    ButtonBuilder,
    ButtonStyle,
    ActionRowBuilder,
    StringSelectMenuBuilder,
    StringSelectMenuOptionBuilder,
    ComponentType,
} = require("discord.js");

module.exports = {
    name: "help",
    aliases: ["h", "commands", "cmds"],
    description: "Display the help menu",
    category: "info",
    cooldown: 3,
    run: async (client, message, args, prefix) => {
        const C = {
            primary: 0x5865F2,
            success: 0x57F287,
            danger: 0xED4245,
            warning: 0xFEE75C,
            dark: 0x23272A,
            gray: 0x2C2F33,
        };

        const categories = {
            antinuke: {
                color: C.primary,
                title: "Antinuke",
                desc: "Protect your server from destruction",
                commands: [
                    { name: "antinuke", desc: "Enable/disable antinuke protection" },
                    { name: "whitelist", desc: "Add/remove whitelisted users" },
                    { name: "multiwhitelist", desc: "Whitelist multiple users at once" },
                    { name: "extraowner", desc: "Set extra owners for the server" },
                ]
            },
            antiraid: {
                color: C.warning,
                title: "AntiRaid",
                desc: "Stop server raids before they start",
                commands: [
                    { name: "antiraid", desc: "Configure anti-raid settings" },
                    { name: "arsetup", desc: "Setup raid protection parameters" },
                ]
            },
            automod: {
                color: C.primary,
                title: "Automod",
                desc: "Advanced message filtering & strikes",
                commands: [
                    { name: "automod", desc: "Toggle automod modules" },
                    { name: "amsetup", desc: "Configure automod settings" },
                    { name: "amwhitelist", desc: "Whitelist users from automod" },
                    { name: "amchannelwl", desc: "Whitelist channels from automod" },
                    { name: "amrolewl", desc: "Whitelist roles from automod" },
                    { name: "amfilter", desc: "Manage content filters" },
                    { name: "amhistory", desc: "View automod strike history" },
                ]
            },
            verification: {
                color: C.success,
                title: "Verification",
                desc: "Captcha-based member onboarding",
                commands: [
                    { name: "verification setup", desc: "Create verification system" },
                    { name: "verification status", desc: "Check verification status" },
                    { name: "verification disable", desc: "Disable verification" },
                ]
            },
            moderation: {
                color: C.danger,
                title: "Moderation",
                desc: "Server management tools",
                commands: [
                    { name: "ban", desc: "Ban a member from the server" },
                    { name: "kick", desc: "Kick a member from the server" },
                    { name: "mute", desc: "Timeout a member" },
                    { name: "unban", desc: "Unban a user" },
                    { name: "purge", desc: "Bulk delete messages" },
                    { name: "role", desc: "Add/remove member roles" },
                    { name: "nickname", desc: "Change a user's nickname" },
                    { name: "hide", desc: "Hide a channel" },
                    { name: "lock", desc: "Lock a channel" },
                ]
            },
            info: {
                color: C.primary,
                title: "Info & Utility",
                desc: "General bot information",
                commands: [
                    { name: "help", desc: "Show this help menu" },
                    { name: "ping", desc: "Check bot latency" },
                    { name: "stats", desc: "View bot statistics" },
                    { name: "userinfo", desc: "Display user information" },
                    { name: "serverinfo", desc: "Display server information" },
                    { name: "avatar", desc: "Fetch a user's avatar" },
                    { name: "banner", desc: "Fetch a user's banner" },
                    { name: "prefix", desc: "Change the bot prefix" },
                ]
            },
        };

        const buildCategoryContainer = (catKey) => {
            const cat = categories[catKey];
            let content = `**${cat.title}** — ${cat.desc}\n\n`;
            cat.commands.forEach(cmd => {
                content += `• \`${prefix}${cmd.name}\` — ${cmd.desc}\n`;
            });

            return new ContainerBuilder()
                .setAccentColor(cat.color)
                .addTextDisplayComponents(new TextDisplayBuilder().setContent(`## **${cat.title} Commands**`))
                .addSeparatorComponents(new SeparatorBuilder().setDivider(true).setSpacing(SeparatorSpacingSize.Small))
                .addTextDisplayComponents(new TextDisplayBuilder().setContent(content))
                .addSeparatorComponents(new SeparatorBuilder().setDivider(true).setSpacing(SeparatorSpacingSize.Small))
                .addTextDisplayComponents(new TextDisplayBuilder().setContent(`Use the dropdown below to browse categories.`));
        };

        const mainContainer = new ContainerBuilder()
            .setAccentColor(C.primary)
            .addTextDisplayComponents(
                new TextDisplayBuilder().setContent(
                    `# **NOOBLU SECURITY**\n` +
                    `Server Protection Bot`
                )
            )
            .addSeparatorComponents(
                new SeparatorBuilder().setDivider(true).setSpacing(SeparatorSpacingSize.Small)
            )
            .addTextDisplayComponents(
                new TextDisplayBuilder().setContent(
                    `**Welcome, ${message.author.username}!**\n\n` +
                    `Nooblu Security is a high-performance security bot designed to protect your server from nuking, raiding, spam, and other threats.\n\n` +
                    `**Features:**\n` +
                    `• Real-time antinuke protection\n` +
                    `• Anti-raid detection & auto-ban\n` +
                    `• Advanced automod with strikes\n` +
                    `• Captcha verification system\n` +
                    `• Auto-recovery for deleted channels/roles`
                )
            )
            .addSeparatorComponents(
                new SeparatorBuilder().setDivider(true).setSpacing(SeparatorSpacingSize.Small)
            )
            .addTextDisplayComponents(
                new TextDisplayBuilder().setContent(
                    `**Quick Start:**\n` +
                    `• \`${prefix}panel\` — Open the security dashboard\n` +
                    `• \`${prefix}antinuke enable\` — Enable protection\n` +
                    `• \`${prefix}whitelist @user\` — Protect trusted admins\n\n` +
                    `**Support:** [discord.gg/susmitaop](https://discord.gg/susmitaop)`
                )
            );

        const selectMenu = new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
                .setCustomId(`help_nav_${message.id}`)
                .setPlaceholder("Browse command categories...")
                .addOptions(
                    new StringSelectMenuOptionBuilder().setLabel("Antinuke").setDescription("Server destruction protection").setValue("antinuke").setEmoji("🛡️"),
                    new StringSelectMenuOptionBuilder().setLabel("AntiRaid").setDescription("Raid detection & prevention").setValue("antiraid").setEmoji("⚔️"),
                    new StringSelectMenuOptionBuilder().setLabel("Automod").setDescription("Message filtering & strikes").setValue("automod").setEmoji("🤖"),
                    new StringSelectMenuOptionBuilder().setLabel("Verification").setDescription("Captcha member onboarding").setValue("verification").setEmoji("🔐"),
                    new StringSelectMenuOptionBuilder().setLabel("Moderation").setDescription("Ban, kick, mute, purge tools").setValue("moderation").setEmoji("🔨"),
                    new StringSelectMenuOptionBuilder().setLabel("Info & Utility").setDescription("Stats, ping, userinfo, etc.").setValue("info").setEmoji("ℹ️")
                )
        );

        const buttonRow = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId(`help_panel_${message.id}`)
                .setLabel("Dashboard")
                .setStyle(ButtonStyle.Success)
                .setEmoji("🚀"),
            new ButtonBuilder()
                .setURL("https://discord.gg/susmitaop")
                .setLabel("Support")
                .setStyle(ButtonStyle.Link)
                .setEmoji("💬"),
            new ButtonBuilder()
                .setCustomId(`help_invite_${message.id}`)
                .setLabel("Invite")
                .setStyle(ButtonStyle.Primary)
                .setEmoji("🔗")
        );

        const helpMsg = await message.channel.send({
            components: [mainContainer, selectMenu, buttonRow],
            flags: MessageFlags.IsComponentsV2,
        });

        const collector = helpMsg.createMessageComponentCollector({
            time: 120000,
            filter: (i) => {
                if (i.user.id !== message.author.id) {
                    i.reply({ content: `❌ This help menu is for **${message.author.username}** only.`, flags: MessageFlags.Ephemeral }).catch(() => {});
                    return false;
                }
                return true;
            },
        });

        collector.on("collect", async (interaction) => {
            if (interaction.isStringSelectMenu()) {
                const value = interaction.values[0];
                const categoryContainer = buildCategoryContainer(value);
                await interaction.reply({ components: [categoryContainer], flags: MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral });
                return;
            }

            if (interaction.customId.startsWith("help_panel_")) {
                const panelCmd = client.commands.get("panel") || client.commands.get("dashboard");
                if (panelCmd) {
                    await interaction.reply({ content: `🚀 Opening the security dashboard...`, flags: MessageFlags.Ephemeral });
                    panelCmd.run(client, message, [], prefix);
                } else {
                    await interaction.reply({ content: `❌ Dashboard command not found. Use \`${prefix}panel\` instead.`, flags: MessageFlags.Ephemeral });
                }
                return;
            }

            if (interaction.customId.startsWith("help_invite_")) {
                await interaction.reply({ content: `🔗 **Invite Nooblu Security:** https://discord.com/oauth2/authorize?client_id=${client.user.id}&permissions=8&scope=bot`, flags: MessageFlags.Ephemeral });
                return;
            }
        });

        collector.on("end", () => {
            const disabledMenu = new ActionRowBuilder().addComponents(StringSelectMenuBuilder.from(selectMenu.components[0]).setDisabled(true));
            const disabledButtons = new ActionRowBuilder().addComponents(buttonRow.components.map(btn => btn.data.style === ButtonStyle.Link ? btn : ButtonBuilder.from(btn).setDisabled(true)));
            helpMsg.edit({ components: [mainContainer, disabledMenu, disabledButtons], flags: MessageFlags.IsComponentsV2 }).catch(() => {});
        });
    },
};
