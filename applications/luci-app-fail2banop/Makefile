include $(TOPDIR)/rules.mk

PKG_VERSION:=1.0.2
PKG_RELEASE:=1

LUCI_TITLE:=LuCI configuration for Fail2Ban OpenWrt
LUCI_DEPENDS:=+fail2banop
LUCI_PKGARCH:=all

define Package/luci-app-fail2banop/postinst
#!/bin/sh
root="$${IPKG_INSTROOT:-}"
link="$${root}/usr/share/linkeasefull/desktop-apps.d/20-fail2banop.json"
if [ ! -e "$${link}" ] && [ ! -L "$${link}" ]; then
	mkdir -p "$${root}/usr/share/linkeasefull/desktop-apps.d"
	ln -s /usr/share/fail2banop/fail2banop-plugin.json "$${link}" || true
fi
if [ -z "$${root}" ]; then
	rm -f /tmp/luci-indexcache
fi
exit 0
endef

define Package/luci-app-fail2banop/prerm
#!/bin/sh
link="$${IPKG_INSTROOT}/usr/share/linkeasefull/desktop-apps.d/20-fail2banop.json"
if [ -L "$${link}" ] && readlink "$${link}" | grep -qx /usr/share/fail2banop/fail2banop-plugin.json; then
	rm -f "$${link}"
fi
exit 0
endef

include $(TOPDIR)/feeds/luci/luci.mk

# call BuildPackage - OpenWrt buildroot signature
