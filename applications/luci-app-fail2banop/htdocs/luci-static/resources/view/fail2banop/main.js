'use strict';
'require view';
'require form';
'require uci';
'require fs';

return view.extend({
	load: function() {
		return Promise.all([
			uci.load('fail2banop'),
			fs.exec('/etc/init.d/fail2banop', [ 'status' ]).catch(function() { return { code: 1 }; }),
			fs.exec('/usr/sbin/fail2ban_op_bin', [ 'show-ipset' ]).catch(function() { return { stdout: '' }; })
		]);
	},

	render: function(data) {
		var status = data[1] || {};
		var banned = data[2] || {};
		var m = new form.Map('fail2banop', _('Fail2Ban 防护'),
			_('连续登录失败后自动封禁来源 IP。保存并应用后服务会按新配置重载。'));
		var s = m.section(form.TypedSection, 'fail2banop', _('设置'));
		s.anonymous = true;
		s.addremove = false;

		var o = s.option(form.Flag, 'enabled', _('启用'));
		o.default = '1';
		o.rmempty = false;
		o = s.option(form.Value, 'window', _('统计时间窗口（秒）'));
		o.datatype = 'and(uinteger,min(1))';
		o.default = '600';
		o = s.option(form.Value, 'threshold', _('封禁阈值（次）'));
		o.datatype = 'and(uinteger,min(1))';
		o.default = '10';
		o = s.option(form.Value, 'ban_duration', _('封禁时长（分钟）'));
		o.datatype = 'and(uinteger,min(1))';
		o.default = '1440';

		return m.render().then(function(node) {
			var running = status.code === 0;
			var lines = (banned.stdout || '').trim();
			node.insertBefore(E('div', { 'class': 'cbi-section' }, [
				E('h3', {}, _('运行状态')),
				E('p', {}, running ? _('运行中') : _('未运行')),
				E('h3', {}, _('当前封禁 IP')),
				E('pre', {}, lines || _('暂无'))
			]), node.firstChild);
			return node;
		});
	}
});
