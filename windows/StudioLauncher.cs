using System;
using System.Diagnostics;
using System.IO;
using System.Reflection;
using System.Windows.Forms;

// A portable Windows launcher. Edge owns WebHID permissions and profile storage.
internal static class StudioLauncher
{
    [STAThread]
    private static void Main()
    {
        try
        {
            string edge = null;
            foreach (string root in new[] { "ProgramFiles(x86)", "ProgramFiles", "LOCALAPPDATA" })
            {
                string folder = Environment.GetEnvironmentVariable(root);
                if (String.IsNullOrEmpty(folder)) continue;
                string candidate = Path.Combine(folder, @"Microsoft\Edge\Application\msedge.exe");
                if (File.Exists(candidate)) { edge = candidate; break; }
            }
            if (edge == null) throw new FileNotFoundException("Microsoft Edge is required. You can also open the portable HTML file in Chrome.");
            string directory = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "URX Glow Studio Portable");
            Directory.CreateDirectory(directory);
            string file = Path.Combine(directory, "Studio.html");
            using (Stream source = Assembly.GetExecutingAssembly().GetManifestResourceStream("Studio.html"))
            using (FileStream destination = File.Create(file)) source.CopyTo(destination);
            // Use an isolated profile so these settings apply even when normal Edge is running.
            string profile = Path.Combine(directory, "StudioProfile");
            string arguments = "--user-data-dir=\"" + profile + "\" --no-first-run --no-default-browser-check "
                + "--disable-background-timer-throttling --disable-renderer-backgrounding "
                + "--disable-backgrounding-occluded-windows --app=\"" + new Uri(file).AbsoluteUri + "\"";
            Process.Start(new ProcessStartInfo(edge, arguments) { UseShellExecute = false });
        }
        catch (Exception ex)
        {
            MessageBox.Show(ex.Message, "URX Glow Studio", MessageBoxButtons.OK, MessageBoxIcon.Error);
        }
    }
}
