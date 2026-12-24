#
# Copyright (C) 2026 LinkEase Contributors
#
# This is free software, licensed under the GNU General Public License v3.
#

include $(TOPDIR)/rules.mk

PKG_NAME:=dsh-docker
PKG_VERSION:=0.2.1
PKG_RELEASE:=7
PKGARCH:=all

include $(INCLUDE_DIR)/package.mk

define Package/dsh-docker
	SECTION:=utils
	CATEGORY:=Utilities
	TITLE:=DSH Docker runtime dependencies
	DEPENDS:=+dsh +docker +dockerd
	EXTRA_DEPENDS:=dsh (>=$(PKG_VERSION)-$(if $(CONFIG_USE_APK),r)$(PKG_RELEASE))
endef

define Build/Configure
endef

define Build/Compile
endef

define Package/dsh-docker/install
	$(INSTALL_DIR) $(1)/usr/share/dsh/backends
	printf 'docker\n' >$(1)/usr/share/dsh/backends/docker
endef

define Package/dsh-docker/prerm
#!/bin/sh
if [ -z "$${IPKG_INSTROOT:-}" ] && [ "$${1:-}" != upgrade ] && [ "$$(/usr/libexec/istorec/dsh.sh backend)" = docker ]; then
	/usr/libexec/istorec/dsh.sh stop || exit $$?
fi
exit 0
endef

$(eval $(call BuildPackage,dsh-docker))
