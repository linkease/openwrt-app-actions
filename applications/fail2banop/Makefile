#
# Copyright (C) 2015-2016 OpenWrt.org
# Copyright (C) 2020 jjm2473@gmail.com
#
# This is free software, licensed under the GNU General Public License v3.
#

include $(TOPDIR)/rules.mk

PKG_NAME:=fail2banop
PKG_VERSION:=1.0.2
PKG_RELEASE:=1
PKG_SOURCE:=$(PKG_NAME)-binary-$(PKG_VERSION).tar.gz
PKG_SOURCE_URL:=https://github.com/linkease/fail2ban-openwrt/releases/download/v$(PKG_VERSION)/
PKG_HASH:=3cbe327d31344d4609d09908e38c428db009abd8f4d45648ad31bad6e6a49004

PKG_BUILD_DIR:=$(BUILD_DIR)/$(PKG_NAME)-binary-$(PKG_VERSION)

PKG_BUILD_PARALLEL:=1
PKG_USE_MIPS16:=0

include $(INCLUDE_DIR)/package.mk

define Package/$(PKG_NAME)
	SECTION:=net
	CATEGORY:=Network
	TITLE:=fail2banop - Auto ban ip if the login is failed
	DEPENDS:=+firewall4 +nftables-json
	URL:=https://github.com/linkease/fail2ban-openwrt
endef

define Package/$(PKG_NAME)/description
  Auto ban ip if the login is failed
endef

define Package/$(PKG_NAME)/conffiles
/etc/config/fail2banop
endef

define Package/$(PKG_NAME)/postinst
#!/bin/sh
if [ -z "$${IPKG_INSTROOT}" ]; then
	[ -f /etc/uci-defaults/fail2banop ] && /etc/uci-defaults/fail2banop && rm -f /etc/uci-defaults/fail2banop
	exit 0
fi
exit 0
endef

define Build/Configure
endef

define Build/Compile
endef

define Package/$(PKG_NAME)/install
	$(INSTALL_DIR) $(1)/etc/config $(1)/etc/init.d $(1)/etc/uci-defaults $(1)/usr/sbin
	$(INSTALL_DIR) $(1)/usr/share/nftables.d/chain-pre/input $(1)/usr/share/nftables.d/table-post
	$(INSTALL_BIN) $(PKG_BUILD_DIR)/fail2ban_op_bin.$(ARCH) $(1)/usr/sbin/fail2ban_op_bin
	$(INSTALL_CONF) ./files/fail2banop.config $(1)/etc/config/fail2banop
	$(INSTALL_BIN) ./files/fail2banop.init $(1)/etc/init.d/fail2banop
	$(INSTALL_BIN) ./files/fail2banop.uci-default $(1)/etc/uci-defaults/fail2banop
	$(INSTALL_DATA) ./files/nft-hook/chain-pre/input/20-fail2banop.nft $(1)/usr/share/nftables.d/chain-pre/input/
	$(INSTALL_DATA) ./files/nft-hook/table-post/21-fail2banop.nft $(1)/usr/share/nftables.d/table-post/
endef

$(eval $(call BuildPackage,$(PKG_NAME)))
