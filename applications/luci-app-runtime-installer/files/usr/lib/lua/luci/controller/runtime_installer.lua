-- 运行环境安装器 - 菜单与页面注册
module("luci.controller.runtime_installer", package.seeall)

function index()
	local page = entry({"admin", "services", "runtime-installer"}, view("runtime-installer/main"), _("运行环境安装器"), 88)
	page.dependent = false
	page.leaf = true
end
